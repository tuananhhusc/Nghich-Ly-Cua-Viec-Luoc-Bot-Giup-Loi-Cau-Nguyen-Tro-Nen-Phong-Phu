import type { Root, RootContent, Parent, Text } from 'mdast';
import type { CitationOccurrence } from './types';

/**
 * Nhận diện trích dẫn dạng "số dính liền" (vd. `thiêng liêng1.`, `(Thư 9)51`, `**Thư 33**57`).
 *
 * Một dãy 1–2 chữ số là trích dẫn khi đồng thời:
 *  1. nằm trong node text (không trong link / code / heading);
 *  2. ký tự liền trước là chữ cái hoặc . ” ’ ) ] : "  — HOẶC dãy số đứng đầu node text
 *     ngay sau một node emphasis/strong;
 *  3. ký tự liền trước KHÔNG là chữ số, khoảng trắng, , ; – /  (loại Ga 10,10 · Cn 13,11; 19,2 · 1974–1975);
 *  4. ký tự liền sau là khoảng trắng, dấu câu, | hoặc hết node;
 *  5. giá trị nằm trong [1, số nguồn].
 * Kèm override tường minh cho các vị trí mơ hồ.
 */

const PREV_OK = /[\p{L}.”’)\]:"]/u;
const NEXT_OK = /[\s.,;:)\]*|!?”’]/u;

const CITATION_OVERRIDES: ReadonlyArray<{ text: string; keep: string; n: number }> = [
  // "“cháy rụi” sớm ở tuổi 35" + chú thích [2]
  { text: 'ở tuổi 352', keep: 'ở tuổi 35', n: 2 },
  // "“vinh quang rực rỡ (…)” ở tuổi 35" + chú thích [6]
  { text: 'ở tuổi 356', keep: 'ở tuổi 35', n: 6 },
];

const SKIP = new Set(['heading', 'link', 'linkReference', 'inlineCode', 'code', 'definition', 'html']);

interface Span {
  start: number;
  end: number;
  n: number;
}

function citationNode(n: number, occ: number): RootContent {
  return {
    type: 'citation',
    data: {
      hName: 'm-cite',
      hProperties: { dataN: String(n), dataId: `cite-${n}-${occ}` },
      hChildren: [],
    },
  } as unknown as RootContent;
}

/**
 * CommonMark không đóng dấu `*` khi trước `*` là dấu câu (`”`, `’`) và ngay sau `*` là chữ số
 * (vd. `*“bạn hữu với bạn hữu”*69.`). Hàm tiền xử lý trên chuỗi trong bộ nhớ (không chạm file gốc)
 * bọc chữ số trích dẫn dính liền ngay sau `”*` / `’*` bằng dấu câu `〔n〕` để CommonMark đóng
 * emphasis chuẩn xác, sau đó `markCitations` chuyển `〔n〕` thành node trích dẫn.
 */
export function prepareCommonMarkCitations(markdown: string): string {
  return markdown.replace(/([”’])(\*{1,2})(\d{1,2})(?=[\s.,;:)|!?]|$)/gm, '$1$2〔$3〕');
}

export function markCitations(tree: Root, maxRef: number): CitationOccurrence[] {
  const found: CitationOccurrence[] = [];
  const counts = new Map<number, number>();
  walk(tree, maxRef, found, counts);
  return found;
}

function walk(
  parent: Parent,
  maxRef: number,
  found: CitationOccurrence[],
  counts: Map<number, number>,
): void {
  const next: RootContent[] = [];
  const children = parent.children as RootContent[];
  for (let i = 0; i < children.length; i++) {
    const child = children[i];
    if (child.type === 'text') {
      const prev = i > 0 ? children[i - 1] : undefined;
      next.push(...splitText(child, prev, maxRef, found, counts));
      continue;
    }
    if (!SKIP.has(child.type) && 'children' in child) walk(child as Parent, maxRef, found, counts);
    next.push(child);
  }
  parent.children = next as Parent['children'];
}

function splitText(
  node: Text,
  prev: RootContent | undefined,
  maxRef: number,
  found: CitationOccurrence[],
  counts: Map<number, number>,
): RootContent[] {
  const value = node.value;
  const spans: Span[] = [];

  for (const o of CITATION_OVERRIDES) {
    let idx = value.indexOf(o.text);
    while (idx !== -1) {
      spans.push({ start: idx + o.keep.length, end: idx + o.text.length, n: o.n });
      idx = value.indexOf(o.text, idx + o.text.length);
    }
  }

  // Các trích dẫn đã được bọc `〔n〕` bởi `prepareCommonMarkCitations`
  const wrappedRe = /〔(\d{1,2})〕/g;
  let wm: RegExpExecArray | null;
  while ((wm = wrappedRe.exec(value))) {
    const n = Number(wm[1]);
    if (n >= 1 && n <= maxRef) {
      spans.push({ start: wm.index, end: wm.index + wm[0].length, n });
    }
  }

  const prevIsInline = !!prev && (prev.type === 'emphasis' || prev.type === 'strong');
  const re = /\d+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(value))) {
    const start = m.index;
    const end = start + m[0].length;
    if (spans.some((s) => start < s.end && end > s.start)) continue;
    if (m[0].length > 2) continue;
    const before = start > 0 ? value[start - 1] : '';
    const after = end < value.length ? value[end] : '';
    const prevOk = start === 0 ? prevIsInline : PREV_OK.test(before);
    const nextOk = after === '' || NEXT_OK.test(after);
    const n = Number(m[0]);
    if (prevOk && nextOk && n >= 1 && n <= maxRef) spans.push({ start, end, n });
  }

  if (spans.length === 0) return [node];
  spans.sort((a, b) => a.start - b.start);

  const out: RootContent[] = [];
  let cursor = 0;
  for (const s of spans) {
    if (s.start > cursor) out.push({ type: 'text', value: value.slice(cursor, s.start) });
    const occ = (counts.get(s.n) ?? 0) + 1;
    counts.set(s.n, occ);
    out.push(citationNode(s.n, occ));
    found.push({ n: s.n, context: value.slice(Math.max(0, s.start - 30), s.start) });
    cursor = s.end;
  }
  if (cursor < value.length) out.push({ type: 'text', value: value.slice(cursor) });
  return out;
}
