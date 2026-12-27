import type { Root, RootContent, Heading, Paragraph, Table, Blockquote, List, Link } from 'mdast';
import { toString } from 'mdast-util-to-string';
import { slugifyVi, toRoman } from './slugify-vi';
import { PULL_QUOTES } from '../pull-quotes';
import type { Reference, TocItem } from './types';

/* ---------- Bước 1 (trước khi nhận diện trích dẫn): tách tiêu đề & thư mục ---------- */

interface Preamble {
  titleFull: string;
  bibliographyHeading: string;
  references: Reference[];
}

export function extractPreamble(tree: Root): Preamble {
  // Loại bỏ định nghĩa ảnh base64 (không render, không gửi xuống client)
  tree.children = tree.children.filter((n) => n.type !== 'definition');

  const h1Index = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 1);
  if (h1Index === -1) throw new Error('Không tìm thấy tiêu đề H1 trong file nguồn.');
  const titleFull = toString(tree.children[h1Index]).trim();
  tree.children.splice(h1Index, 1);

  const bibIndex = tree.children.findIndex((n) => n.type === 'heading' && n.depth === 4);
  if (bibIndex === -1) throw new Error('Không tìm thấy mục "Nguồn trích dẫn".');
  const bibNodes = tree.children.splice(bibIndex);
  const bibliographyHeading = toString(bibNodes[0]).trim();

  const references: Reference[] = [];
  for (const node of bibNodes.slice(1)) {
    const lists: List[] = [];
    if (node.type === 'list') lists.push(node);
    if (node.type === 'blockquote') {
      for (const c of node.children) if (c.type === 'list') lists.push(c);
    }
    for (const list of lists) {
      const start = list.start ?? 1;
      list.children.forEach((item, i) => {
        const para = item.children.find((c): c is Paragraph => c.type === 'paragraph');
        if (!para) return;
        const link = para.children.find((c): c is Link => c.type === 'link');
        const before: string[] = [];
        for (const c of para.children) {
          if (c === link) break;
          before.push(toString(c));
        }
        const title = before.join('').trim().replace(/,\s*$/, '');
        references.push({
          n: start + i,
          title,
          linkText: link ? toString(link) : '',
          url: link ? link.url : '',
        });
      });
    }
  }
  return { titleFull, bibliographyHeading, references };
}

/* ---------- Bước 2 (sau khi nhận diện trích dẫn): dựng cấu trúc chuyên khảo ---------- */

const TABLE_CAPTIONS = [
  'Bảng 1. Ngộ nhận về “Nhiều hơn” (Magis giả tạo) đối chiếu với tinh thần Magis đích thực trong Linh đạo Inhã',
  'Bảng 2. Sáu văn kiện lịch sử của Thánh Inhã về nghệ thuật “lược bớt” trong cầu nguyện và khổ chế',
];

export function buildStructure(tree: Root, bibliographyHeading: string): { toc: TocItem[] } {
  const toc: TocItem[] = [{ id: 'dan-nhap', title: 'Dẫn nhập', numeral: '' }];

  // Bảng → booktabs có caption
  let tableIndex = 0;
  for (const node of tree.children) {
    if (node.type === 'table') {
      const t = node as Table;
      t.data = {
        ...(t.data ?? {}),
        hProperties: { dataCaption: TABLE_CAPTIONS[tableIndex] ?? '' },
      };
      tableIndex++;
    }
    // Blockquote chứa danh sách có thứ tự → Lộ trình thực hành
    if (node.type === 'blockquote') {
      const bq = node as Blockquote;
      if (bq.children.length === 1 && bq.children[0].type === 'list' && bq.children[0].ordered) {
        bq.data = { ...(bq.data ?? {}), hName: 'm-steps' };
      }
    }
  }

  // Pull-quotes: chèn sau đoạn chứa câu trích
  for (const q of PULL_QUOTES) {
    const idx = tree.children.findIndex(
      (n) => n.type === 'paragraph' && normalize(toString(n)).includes(normalize(q.text)),
    );
    if (idx === -1) throw new Error(`Pull-quote "${q.id}" không tìm thấy nguyên văn trong bài.`);
    tree.children.splice(idx + 1, 0, {
      type: 'pullQuote',
      data: { hName: 'm-pullquote', hProperties: { dataQuote: q.id }, hChildren: [] },
    } as unknown as RootContent);
  }

  // Gom thành các section: Dẫn nhập + 5 chương
  const sections: RootContent[] = [];
  let current: RootContent[] = [];
  let currentHeading: Heading | null = null;
  let chapter = 0;

  const flush = () => {
    if (!currentHeading) {
      const firstP = current.find((n): n is Paragraph => n.type === 'paragraph');
      if (firstP) firstP.data = { ...(firstP.data ?? {}), hProperties: { dataDropcap: true } };
      sections.push(section('dan-nhap', 'monograph-intro', current, 'Dẫn nhập'));
    } else {
      const id = (currentHeading.data?.hProperties as { id: string }).id;
      sections.push(divider());
      sections.push(section(`${id}-section`, 'monograph-chapter', current, undefined, id));
    }
  };

  for (const node of tree.children) {
    if (node.type === 'heading' && node.depth === 2) {
      flush();
      chapter++;
      const title = toString(node).trim();
      const id = slugifyVi(title);
      const numeral = toRoman(chapter);
      node.children = [{ type: 'text', value: title }];
      node.data = { ...(node.data ?? {}), hProperties: { id, dataNumeral: numeral } };
      toc.push({ id, title, numeral });
      currentHeading = node;
      current = [node];
      continue;
    }
    current.push(node);
  }
  flush();

  tree.children = sections as Root['children'];
  toc.push({ id: 'nguon-trich-dan', title: bibliographyHeading, numeral: '' });
  return { toc };
}

function section(id: string, className: string, children: RootContent[], label?: string, labelledBy?: string) {
  const hProperties: Record<string, unknown> = { id, className: [className] };
  if (label) hProperties.ariaLabel = label;
  if (labelledBy) hProperties.ariaLabelledBy = labelledBy;
  return { type: 'monographSection', data: { hName: 'section', hProperties }, children } as unknown as RootContent;
}

function divider(): RootContent {
  return { type: 'divider', data: { hName: 'm-divider', hChildren: [] } } as unknown as RootContent;
}

export function normalize(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}
