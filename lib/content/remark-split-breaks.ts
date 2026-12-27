import type { Root, RootContent, Paragraph, PhrasingContent, Parent } from 'mdast';

/**
 * File nguồn (xuất từ Google Docs) nối nhiều đoạn văn bằng hard-break ("␣␣\n").
 * Plugin này tách mỗi paragraph tại node `break` thành các paragraph riêng,
 * và nâng mốc ảnh `![][imageN]` thành một khối figure độc lập.
 * Chỉ thay đổi trình bày — không thêm, không bớt ký tự nào.
 */
export function splitBreaks(tree: Root): void {
  walk(tree);
}

const CONTAINERS = new Set(['blockquote', 'list', 'listItem']);

function walk(parent: Parent): void {
  const out: RootContent[] = [];
  for (const child of parent.children as RootContent[]) {
    if (child.type === 'paragraph') {
      out.push(...splitParagraph(child));
      continue;
    }
    if (CONTAINERS.has(child.type)) walk(child as Parent);
    out.push(child);
  }
  parent.children = out as Parent['children'];
}

function splitParagraph(p: Paragraph): RootContent[] {
  const segments: PhrasingContent[][] = [[]];
  for (const c of p.children) {
    if (c.type === 'break') segments.push([]);
    else segments[segments.length - 1].push(c);
  }

  const result: RootContent[] = [];
  for (const seg of segments) {
    trimSegment(seg);
    if (seg.length === 0) continue;
    const meaningful = seg.filter((n) => !(n.type === 'text' && n.value.trim() === ''));
    const only = meaningful[0];
    if (meaningful.length === 1 && only.type === 'imageReference') {
      result.push(figureSlot(only.identifier));
      continue;
    }
    result.push({ type: 'paragraph', children: seg });
  }
  return result;
}

function trimSegment(seg: PhrasingContent[]): void {
  const first = seg[0];
  if (first && first.type === 'text') first.value = first.value.replace(/^\s+/, '');
  const last = seg[seg.length - 1];
  if (last && last.type === 'text') last.value = last.value.replace(/\s+$/, '');
  for (let i = seg.length - 1; i >= 0; i--) {
    const n = seg[i];
    if (n.type === 'text' && n.value === '') seg.splice(i, 1);
  }
}

function figureSlot(identifier: string): RootContent {
  return {
    type: 'figureSlot',
    data: {
      hName: 'm-figure',
      hProperties: { dataSlot: identifier.toLowerCase() },
      hChildren: [],
    },
  } as unknown as RootContent;
}
