import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import type { Root as MdastRoot, RootContent as MdastContent, Parent as MdastParent } from 'mdast';
import type { Root as HastRoot, Element } from 'hast';
import { toString as hastToString } from 'hast-util-to-string';
import { visit } from 'unist-util-visit';

import { splitBreaks } from './remark-split-breaks';
import { markCitations, prepareCommonMarkCitations } from './remark-citations';
import { extractPreamble, buildStructure } from './remark-monograph-structure';
import { applyReadabilityPass, cleanDisplayText } from './remark-readability';
import { applyGlossary } from './rehype-glossary';
import type { Monograph } from './types';

function tagInlineQuotes(tree: HastRoot): void {
  visit(tree, 'element', (node: Element) => {
    if (node.tagName === 'em') {
      const txt = hastToString(node).trim();
      if (txt.startsWith('“') || txt.startsWith('"')) {
        node.properties = { ...(node.properties ?? {}), dataQuote: 'true' };
      }
    }
  });
}

function countStats(tree: HastRoot, referencesCount: number, citationsCount: number) {
  let chapters = 0;
  let tables = 0;
  let figures = 0;
  let steps = 0;

  visit(tree, 'element', (node: Element) => {
    if (node.tagName === 'h2') chapters++;
    if (node.tagName === 'table') tables++;
    if (node.tagName === 'm-figure') figures++;
    if (node.tagName === 'm-steps') {
      visit(node, 'element', (inner: Element) => {
        if (inner.tagName === 'li') steps++;
      });
    }
  });

  // Đếm từ thân bài (loại các phần tử UI không có văn bản như m-cite, m-sidenote, m-pullquote, m-figure)
  const cloneWords = extractBodyText(tree);
  const words = cloneWords.split(/\s+/).filter(Boolean).length;
  // Tốc độ đọc chuyên khảo học thuật tiếng Việt ~200 từ/phút
  const readingMinutes = Math.max(1, Math.round(words / 200));

  return {
    words,
    readingMinutes,
    chapters,
    references: referencesCount,
    citations: citationsCount,
    tables,
    figures,
    steps,
  };
}

/**
 * Trích văn bản thân bài thuần từ cây hast (bỏ các node do hệ thống thêm:
 * m-cite, m-sidenote, m-pullquote, m-figure, m-divider) để phục vụ kiểm định & thống kê.
 */
export function extractBodyText(tree: HastRoot): string {
  const SKIP = new Set(['m-cite', 'm-sidenote', 'm-pullquote', 'm-figure', 'm-divider']);
  const parts: string[] = [];

  const walk = (node: HastRoot | Element) => {
    for (const child of node.children) {
      if (child.type === 'text') {
        parts.push(child.value);
      } else if (child.type === 'element' && !SKIP.has(child.tagName)) {
        walk(child);
        if (
          child.tagName === 'p' ||
          child.tagName === 'h2' ||
          child.tagName === 'li' ||
          child.tagName === 'td' ||
          child.tagName === 'th'
        ) {
          parts.push(' ');
        }
      }
    }
  };
  walk(tree);
  return parts.join('').replace(/\s+/g, ' ').trim();
}

/**
 * Trích văn bản thân bài từ cây mdast với khoảng trắng giữa các khối (paragraph, heading, listItem, tableCell),
 * đồng nhất cách tách khối với `extractBodyText(hast)`.
 */
function extractMdastText(node: MdastRoot | MdastParent): string {
  const BLOCKS = new Set(['paragraph', 'heading', 'listItem', 'tableCell']);
  const parts: string[] = [];
  const walk = (n: MdastRoot | MdastParent) => {
    for (const child of n.children as MdastContent[]) {
      if (child.type === 'text') {
        parts.push(child.value);
      } else if ('children' in child) {
        walk(child as MdastParent);
        if (BLOCKS.has(child.type)) parts.push(' ');
      }
    }
  };
  walk(node);
  return parts.join('').replace(/\s+/g, ' ').trim();
}

export function buildMonograph(markdown: string): Monograph {
  const parser = unified().use(remarkParse).use(remarkGfm);
  const mdast = parser.parse(prepareCommonMarkCitations(markdown)) as MdastRoot;

  // 1. Tách tiêu đề H1 và danh sách 92 Nguồn trích dẫn; bỏ base64 definitions
  const { titleFull, bibliographyHeading, references } = extractPreamble(mdast);

  // 2. Tách đoạn tại hard-break và nâng mốc ảnh ![][imageN] thành figureSlot
  splitBreaks(mdast);

  // 3. Nhận diện trích dẫn số dính liền (1..92) + overrides
  const citations = markCitations(mdast, references.length);

  // 4. Dựng cấu trúc chuyên khảo (sections, Roman numerals, tables, 5 steps, pull-quotes)
  const { toc } = buildStructure(mdast, bibliographyHeading);

  // 4b. Lược dấu `–`, `-`, `—`, chú thích tiếng Anh đi kèm tiếng Việt và chữ in đậm trong nội dung
  applyReadabilityPass(mdast);
  const cleanedToc = toc.map((t) => ({ ...t, title: cleanDisplayText(t.title) }));

  // Lưu văn bản thuần sau khi chuẩn hóa để kiểm định
  const sourcePlainText = extractMdastText(mdast);

  // Lấy mô tả SEO (~160 ký tự) từ đoạn dẫn nhập đầu tiên đã chuẩn hóa
  const firstParaText = sourcePlainText;
  const description =
    firstParaText.length > 165
      ? `${firstParaText.slice(0, 162).replace(/\s+\S*$/, '')}…`
      : firstParaText;

  // 5. Chuyển mdast → hast
  const rehypeBridge = unified().use(remarkRehype, { allowDangerousHtml: false });
  const hast = rehypeBridge.runSync(mdast) as HastRoot;

  // 6. Gắn chú giải thuật ngữ (marginalia) và đánh dấu trích dẫn inline
  applyGlossary(hast);
  tagInlineQuotes(hast);

  // Tách title / subtitle tại dấu hai chấm đầu tiên và làm sạch dấu gạch ngang
  const cleanTitleFull = cleanDisplayText(titleFull);
  const colonIdx = cleanTitleFull.indexOf(':');
  const title = colonIdx !== -1 ? cleanTitleFull.slice(0, colonIdx).trim() : cleanTitleFull;
  const subtitle = colonIdx !== -1 ? cleanTitleFull.slice(colonIdx + 1).trim() : '';

  const stats = countStats(hast, references.length, citations.length);

  return {
    title,
    subtitle,
    description,
    tree: hast,
    toc: cleanedToc,
    references,
    citations,
    stats,
    sourcePlainText,
  };
}
