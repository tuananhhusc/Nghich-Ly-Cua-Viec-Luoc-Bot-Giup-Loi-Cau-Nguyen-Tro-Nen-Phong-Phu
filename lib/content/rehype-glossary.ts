import type { Root, Element, ElementContent, Text, RootContent } from 'hast';
import { GLOSSARY } from '../glossary';

/**
 * Bọc các thuật ngữ trong thân bài bằng <m-gloss>. Lần xuất hiện đầu tiên của mỗi thuật ngữ
 * (trong đoạn văn / mục danh sách) kèm <m-sidenote> — ghi chú lề kiểu Tufte trên desktop.
 * Các chương sau: chỉ bọc lần xuất hiện đầu tiên mỗi chương (popover). Văn bản không đổi.
 */
const ALLOWED_BLOCKS = new Set(['p', 'li']);
const BLOCKED = new Set(['a', 'sup', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'm-cite', 'm-pullquote', 'm-gloss', 'th', 'td', 'table']);

export function applyGlossary(tree: Root): void {
  const seenGlobal = new Set<string>();
  const seenInSection = new Set<string>();
  let sectionIndex = -1;

  const visit = (node: Root | Element, inBlock: boolean) => {
    const out: (RootContent | ElementContent)[] = [];
    for (const child of node.children) {
      if (child.type === 'element') {
        if (child.tagName === 'section' && node.type === 'root') {
          sectionIndex++;
          seenInSection.clear();
        }
        if (!BLOCKED.has(child.tagName)) visit(child, inBlock || ALLOWED_BLOCKS.has(child.tagName));
        out.push(child);
        continue;
      }
      if (child.type === 'text' && inBlock) {
        out.push(...wrap(child));
        continue;
      }
      out.push(child);
    }
    node.children = out as typeof node.children;
  };

  const wrap = (text: Text): ElementContent[] => {
    const result: ElementContent[] = [];
    let rest = text.value;
    for (;;) {
      let best: { idx: number; len: number; id: string } | null = null;
      for (const g of GLOSSARY) {
        const key = `${g.id}:${sectionIndex}`;
        if (seenInSection.has(key)) continue;
        const m = g.match.exec(rest);
        if (m && (best === null || m.index < best.idx)) best = { idx: m.index, len: m[0].length, id: g.id };
      }
      if (!best) break;
      if (best.idx > 0) result.push({ type: 'text', value: rest.slice(0, best.idx) });
      const first = !seenGlobal.has(best.id);
      seenGlobal.add(best.id);
      seenInSection.add(`${best.id}:${sectionIndex}`);
      result.push({
        type: 'element',
        tagName: 'm-gloss',
        properties: { dataTerm: best.id },
        children: [{ type: 'text', value: rest.slice(best.idx, best.idx + best.len) }],
      });
      if (first) {
        result.push({ type: 'element', tagName: 'm-sidenote', properties: { dataTerm: best.id }, children: [] });
      }
      rest = rest.slice(best.idx + best.len);
    }
    if (rest) result.push({ type: 'text', value: rest });
    return result;
  };

  visit(tree, false);
}
