import type { Root as HastRoot, Element } from 'hast';
import { toString as hastToString } from 'hast-util-to-string';
import type { Reference, TocItem } from './types';
import { GLOSSARY } from '../glossary';

export interface SearchItem {
  id: string;
  kind: 'section' | 'excerpt' | 'glossary' | 'reference';
  title: string;
  snippet: string;
  targetId: string;
  badge: string;
}

/**
 * Tạo chỉ mục tìm kiếm nhẹ trên Server để hộp thoại Tìm kiếm (Ctrl K) tra cứu tức thời
 * theo chương, đoạn văn, thuật ngữ và nguồn trích dẫn mà không cần gọi API.
 */
export function buildSearchIndex(
  tree: HastRoot,
  toc: TocItem[],
  references: Reference[],
): SearchItem[] {
  const items: SearchItem[] = [];

  for (const t of toc) {
    items.push({
      id: `toc-${t.id}`,
      kind: 'section',
      title: t.numeral ? `Chương ${t.numeral}: ${t.title}` : t.title,
      snippet: 'Chuyển tới đề mục trong bài nghiên cứu',
      targetId: t.id,
      badge: t.numeral ? `Chương ${t.numeral}` : 'Đề mục',
    });
  }

  let currentSectionId = 'dan-nhap';
  let currentSectionTitle = 'Dẫn nhập';
  let pCounter = 0;

  const walk = (node: HastRoot | Element) => {
    for (const child of node.children) {
      if (child.type !== 'element') continue;
      if (child.tagName === 'h2') {
        const hid = typeof child.properties?.id === 'string' ? child.properties.id : currentSectionId;
        currentSectionId = hid;
        currentSectionTitle = hastToString(child).trim();
        continue;
      }
      if (child.tagName === 'p') {
        const text = hastToString(child).replace(/\s+/g, ' ').trim();
        if (text.length >= 40) {
          pCounter++;
          const pid = `p-${pCounter}`;
          child.properties = { ...(child.properties ?? {}), id: pid };
          items.push({
            id: pid,
            kind: 'excerpt',
            title: currentSectionTitle,
            snippet: text,
            targetId: pid,
            badge: 'Đoạn văn',
          });
        }
        continue;
      }
      if (child.tagName === 'section' || child.tagName === 'm-steps' || child.tagName === 'ol' || child.tagName === 'li') {
        walk(child);
      }
    }
  };
  walk(tree);

  for (const g of GLOSSARY) {
    items.push({
      id: `gloss-${g.id}`,
      kind: 'glossary',
      title: `${g.label} (${g.kicker})`,
      snippet: g.note,
      targetId: 'dan-nhap',
      badge: 'Thuật ngữ',
    });
  }

  for (const r of references) {
    items.push({
      id: `bib-${r.n}`,
      kind: 'reference',
      title: r.title ? `[${r.n}] ${r.title}` : `[${r.n}] ${r.linkText || r.url}`,
      snippet: r.url || r.linkText,
      targetId: `ref-${r.n}`,
      badge: `Nguồn #${r.n}`,
    });
  }

  return items;
}
