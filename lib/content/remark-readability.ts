import type { Root, RootContent, Parent, PhrasingContent, Text } from 'mdast';

/**
 * Các cụm chú thích tiếng Anh đặt ngay cạnh cụm tiếng Việt đã dịch đầy đủ trong bài.
 * Lược bỏ để câu văn tiếng Việt liền mạch và dễ tiếp cận hơn, đồng thời giữ nguyên
 * thuật ngữ Linh đạo I-nhã gốc Latinh/Tây Ban Nha (Magis, AMDG, tantum quantum,
 * discreta caritas, acedia, sentir y gustar, no el mucho saber, por compás).
 */
const ENGLISH_GLOSS_PATTERNS: RegExp[] = [
  /\s*\(\s*less is more\s*\)/gi,
  /\s*\(\s*the more universal the good is,\s*the more is it divine\s*\)/gi,
  /\s*\(\s*work smarter,\s*not harder\s*\)/gi,
  /\s*\(\s*counterfeit Ignatian service\s*\)/gi,
  /\s*\(\s*magnanimity\s*\)/gi,
  /\s*\(\s*burnout\s*\)/gi,
  /\s*\(\s*scruples\s*\)/gi,
  /\s*\(\s*contemplatives in action\s*\)/gi,
  /\s*\(\s*discriminating charity\s*\)/gi,
  /\s*\(\s*progressive simplification\s*\)/gi,
  /\s*\(\s*checklist\s*\)/gi,
  /\s*\(\s*false sense of obligation\s*\)/gi,
  /\s*\(\s*One in,\s*one out\s*\)/gi,
  /\s*\(\s*Examen\s*\)/gi,
];

/**
 * Chuẩn hóa một chuỗi văn bản tiếng Việt:
 * - Xóa các cụm tiếng Anh chú thích đi kèm tiếng Việt
 * - Thay khoảng số dùng dấu `–` thành ` đến `
 * - Chuẩn hóa danh từ riêng có gạch nối (`I-nhã` → `Inhã`, `Rô-ma` → `Roma`, `phản-khối-lượng` → `phản khối lượng`)
 * - Loại bỏ hoàn toàn các dấu `—`, `–`, `-` còn lại trong nội dung hiển thị
 */
export function cleanDisplayText(input: string): string {
  let out = input;

  for (const re of ENGLISH_GLOSS_PATTERNS) {
    out = out.replace(re, '');
  }

  // Khoảng số dùng en-dash: "1974–1975", "10–15", "LT 12–13"
  out = out.replace(/(\d)\s*\u2013\s*(\d)/g, '$1 đến $2');

  // Từ ghép / tên riêng có gạch nối quen thuộc
  out = out.replace(/I-nhã/g, 'Inhã');
  out = out.replace(/I-Nhã/g, 'Inhã');
  out = out.replace(/Rô-ma/g, 'Roma');
  out = out.replace(/phản-khối-lượng/g, 'phản khối lượng');
  out = out.replace(/Peter-Hans/g, 'Peter Hans');
  out = out.replace(/ô-liu/g, 'ô liu');

  // Dấu gạch ngang đứng giữa câu sau dấu hỏi hoặc giữa hai mệnh đề: "Inhã? - Khi" → "Inhã? Khi"
  out = out.replace(/([?!.:,;])\s*[\u2014\u2013-]\s*/g, '$1 ');

  // Dấu `—` hoặc `–` giữa hai vế câu → dấu phẩy tự nhiên
  out = out.replace(/\s*[\u2014\u2013]\s*/g, ', ');

  // Các dấu `-` còn sót lại giữa chữ/số
  out = out.replace(/\s*-\s*/g, ' ');

  // Dọn khoảng trắng và dấu câu thừa phát sinh
  out = out.replace(/\(\s*\)/g, '');
  out = out.replace(/\s+([.,;:!?)])/g, '$1');
  out = out.replace(/,\s*,/g, ',');
  out = out.replace(/:\s*,/g, ':');
  out = out.replace(/\(\s+,/g, '(');
  out = out.replace(/ {2,}/g, ' ');

  return out;
}

/**
 * Loại bỏ các cụm chú thích tiếng Anh dạng `(<em>less is more</em>)` nằm trải qua
 * ba node anh em: text kết thúc bằng `(` + emphasis tiếng Anh + text bắt đầu bằng `)`.
 */
const ENGLISH_EM_TEXT = new Set([
  'less is more',
  'the more universal the good is, the more is it divine',
  'work smarter, not harder',
  'counterfeit ignatian service',
  'magnanimity',
  'burnout',
  'scruples',
  'contemplatives in action',
  'discriminating charity',
  'progressive simplification',
  'checklist',
  'false sense of obligation',
  'one in, one out',
]);

function stripParentheticalEnglish(children: PhrasingContent[]): PhrasingContent[] {
  const out: PhrasingContent[] = [];
  for (let i = 0; i < children.length; i++) {
    const prev = out[out.length - 1];
    const curr = children[i];
    const next = children[i + 1];

    if (
      prev &&
      prev.type === 'text' &&
      curr.type === 'emphasis' &&
      curr.children.length === 1 &&
      curr.children[0].type === 'text' &&
      ENGLISH_EM_TEXT.has(curr.children[0].value.trim().toLowerCase()) &&
      next &&
      next.type === 'text' &&
      /\(\s*$/.test(prev.value) &&
      /^\s*\)/.test(next.value)
    ) {
      prev.value = prev.value.replace(/\s*\(\s*$/, '');
      next.value = next.value.replace(/^\s*\)/, '');
      continue;
    }

    out.push(curr);
  }
  return out;
}

/**
 * Chuyển toàn bộ in đậm (`strong`) trong thân bài, danh sách và ô nội dung bảng
 * thành chữ thường; đồng thời làm sạch dấu `–`, `-`, `—` và các chú thích tiếng Anh.
 */
export function applyReadabilityPass(tree: Root): void {
  walk(tree, false);
}

const UNWRAP_STRONG_CONTAINERS = new Set(['paragraph', 'tableCell', 'listItem', 'blockquote']);

function walk(node: Parent, inBodyContainer: boolean): void {
  const isTableRow = node.type === 'tableRow';
  const children = node.children as RootContent[];

  // Ở cấp inline, trước hết gỡ cụm `(` + `<em>english</em>` + `)`
  const cleanedInline =
    node.type === 'paragraph' ||
    node.type === 'tableCell' ||
    node.type === 'heading' ||
    node.type === 'strong'
      ? (stripParentheticalEnglish(children as PhrasingContent[]) as RootContent[])
      : children;

  const nextChildren: RootContent[] = [];

  for (let i = 0; i < cleanedInline.length; i++) {
    const child = cleanedInline[i];

    // Không biến header bảng (hàng đầu tiên của table) mất cấu trúc, chỉ làm sạch chữ
    if (child.type === 'table') {
      const rows = child.children;
      rows.forEach((row, rIdx) => {
        walk(row as Parent, rIdx > 0);
      });
      nextChildren.push(child);
      continue;
    }

    if (child.type === 'strong' && inBodyContainer) {
      walk(child as Parent, true);
      nextChildren.push(...(child.children as RootContent[]));
      continue;
    }

    if (child.type === 'text') {
      const t = child as Text;
      t.value = cleanDisplayText(t.value);
      if (t.value.length > 0) nextChildren.push(t);
      continue;
    }

    if ('children' in child) {
      const nextInBody =
        inBodyContainer || (!isTableRow && UNWRAP_STRONG_CONTAINERS.has(child.type));
      walk(child as Parent, nextInBody);
    }

    nextChildren.push(child);
  }

  // Gộp các node text liền kề để làm sạch dấu câu / khoảng trắng biên
  const merged: RootContent[] = [];
  for (const c of nextChildren) {
    const last = merged[merged.length - 1];
    if (c.type === 'text' && last && last.type === 'text') {
      last.value = cleanDisplayText(last.value + c.value);
    } else {
      merged.push(c);
    }
  }

  node.children = merged as Parent['children'];
}
