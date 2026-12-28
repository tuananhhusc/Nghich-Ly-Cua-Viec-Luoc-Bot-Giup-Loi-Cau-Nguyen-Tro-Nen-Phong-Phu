import type { Root, RootContent, Parent, PhrasingContent, Text } from 'mdast';

/**
 * Các cụm chú thích tiếng nước ngoài (Anh / Latinh / Tây Ban Nha) nằm trong ngoặc đơn
 * ngay cạnh phần diễn đạt tiếng Việt đã đầy đủ ý nghĩa.
 */
const FOREIGN_PAREN_PATTERNS: RegExp[] = [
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
  /\s*\(\s*sentir y gustar\s*\)/gi,
  /\s*\(\s*no el mucho saber\s*\)/gi,
  /\s*\(\s*discreta caritas\s*\)/gi,
  /\s*\(\s*acedia\s*\)/gi,
  /\s*\(\s*tantum quantum\s*\)/gi,
  /\s*\(\s*indiferentes\s*\)/gi,
  /\s*\(\s*oblaciones de mayor estima y mayor momento\s*\)/gi,
  /\s*\(\s*kenosis\s*\)/gi,
  /\s*\(\s*No el mucho saber harta y satisface al ánima,\s*mas el sentir y gustar de las cosas internamente\s*\)/gi,
  /\s*\(\s*entre un anhélito y otro\s*\)/gi,
  /\s*\(\s*más,\s*más que\s*\)/gi,
  /\s*\(\s*Catholic Exchange\s*\)/gi,
  /\s*\(\s*Blessed by Less\s*\)/gi,
  /\s*\(\s*Spiritual Decluttering\s+trên\s+Ignatian Spirituality\s*\)/gi,
  /\s*\(\s*agere contra\s*\)/gi,
  /,\s*por compás/gi,
  /\s*[\u2014\u2013-]\s*por compás/gi,
];

/**
 * Chuẩn hóa chuỗi văn bản hiển thị:
 * - Xóa các cụm tiếng nước ngoài trong ngoặc đơn đi kèm tiếng Việt
 * - Xóa toàn bộ dấu ngoặc kép (`“`, `”`, `"`) nhưng giữ nguyên nội dung bên trong
 * - Thay khoảng số dùng dấu `–` thành ` đến `
 * - Loại bỏ hoàn toàn các dấu `—`, `–`, `-`
 */
export function cleanDisplayText(input: string): string {
  let out = input;

  for (const re of FOREIGN_PAREN_PATTERNS) {
    out = out.replace(re, '');
  }

  // Xóa toàn bộ dấu ngoặc kép nhưng giữ nguyên chữ bên trong
  out = out.replace(/[\u201C\u201D"]/g, '');

  // Khoảng số dùng en-dash: "1974–1975", "10–15", "LT 12–13"
  out = out.replace(/(\d)\s*\u2013\s*(\d)/g, '$1 đến $2');

  // Từ ghép / tên riêng có gạch nối
  out = out.replace(/I-nhã/g, 'Inhã');
  out = out.replace(/I-Nhã/g, 'Inhã');
  out = out.replace(/Rô-ma/g, 'Roma');
  out = out.replace(/phản-khối-lượng/g, 'phản khối lượng');
  out = out.replace(/Peter-Hans/g, 'Peter Hans');
  out = out.replace(/ô-liu/g, 'ô liu');

  // Dấu gạch ngang sau dấu câu
  out = out.replace(/([?!.:,;])\s*[\u2014\u2013-]\s*/g, '$1 ');

  // Dấu `—` hoặc `–` giữa hai vế câu → dấu phẩy tự nhiên
  out = out.replace(/\s*[\u2014\u2013]\s*/g, ', ');

  // Các dấu `-` còn sót lại
  out = out.replace(/\s*-\s*/g, ' ');

  // Dọn khoảng trắng và dấu câu thừa phát sinh
  out = out.replace(/\(\s*\)/g, '');
  out = out.replace(/\s+([.,;:!?)])/g, '$1');
  out = out.replace(/,\s*,/g, ',');
  out = out.replace(/:\s*,/g, ':');
  out = out.replace(/\(\s*,/g, '(');
  out = out.replace(/ {2,}/g, ' ');

  return out;
}

const FOREIGN_EM_TEXT = new Set([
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
  'sentir y gustar',
  'no el mucho saber',
  'discreta caritas',
  'acedia',
  'tantum quantum',
  'indiferentes',
  'oblaciones de mayor estima y mayor momento',
  'kenosis',
  'no el mucho saber harta y satisface al ánima, mas el sentir y gustar de las cosas internamente',
  'entre un anhélito y otro',
  'catholic exchange',
  'blessed by less',
  'agere contra',
]);

function isForeignEm(node: PhrasingContent): boolean {
  if (node.type !== 'emphasis') return false;
  if (node.children.length !== 1 || node.children[0].type !== 'text') return false;
  return FOREIGN_EM_TEXT.has(node.children[0].value.trim().toLowerCase());
}

function getEmText(node: PhrasingContent): string {
  if (node.type !== 'emphasis') return '';
  if (node.children.length !== 1 || node.children[0].type !== 'text') return '';
  return node.children[0].value.trim().toLowerCase();
}

/**
 * Gỡ bỏ các cụm chú thích ngoại ngữ nằm trong ngoặc đơn trải qua nhiều node inline:
 * - `(` + `<em>discreta caritas</em>` + `)`
 * - `(` + `<em>más</em>` + `, ` + `<em>más que</em>` + `)`
 * - `(` + `<em>Spiritual Decluttering</em>` + ` trên ` + `<em>Ignatian Spirituality</em>` + `)`
 */
function stripParentheticalForeign(children: PhrasingContent[]): PhrasingContent[] {
  const out: PhrasingContent[] = [];
  for (let i = 0; i < children.length; i++) {
    const prev = out[out.length - 1];
    const curr = children[i];

    // Mẫu 1: `(` + <em>foreign</em> + `)`
    const next1 = children[i + 1];
    if (
      prev &&
      prev.type === 'text' &&
      isForeignEm(curr) &&
      next1 &&
      next1.type === 'text' &&
      /\(\s*$/.test(prev.value) &&
      /^\s*\)/.test(next1.value)
    ) {
      prev.value = prev.value.replace(/\s*\(\s*$/, '');
      next1.value = next1.value.replace(/^\s*\)/, '');
      continue;
    }

    // Mẫu 2: `(` + <em>A</em> + text(`,` / `trên`) + <em>B</em> + `)`
    const mid = children[i + 1];
    const em2 = children[i + 2];
    const next3 = children[i + 3];
    if (
      prev &&
      prev.type === 'text' &&
      /\(\s*$/.test(prev.value) &&
      mid &&
      mid.type === 'text' &&
      em2 &&
      next3 &&
      next3.type === 'text' &&
      /^\s*\)/.test(next3.value)
    ) {
      const a = getEmText(curr);
      const b = getEmText(em2);
      if (
        (a === 'más' && b === 'más que') ||
        (a === 'spiritual decluttering' && b === 'ignatian spirituality')
      ) {
        prev.value = prev.value.replace(/\s*\(\s*$/, '');
        next3.value = next3.value.replace(/^\s*\)/, '');
        i += 2;
        continue;
      }
    }

    out.push(curr);
  }
  return out;
}

/**
 * Chuẩn hóa văn bản để dễ đọc: gỡ in đậm thân bài, gỡ ngoặc kép, gỡ dấu gạch ngang
 * và gỡ các chú thích ngoại ngữ trong ngoặc đơn đi kèm tiếng Việt.
 */
export function applyReadabilityPass(tree: Root): void {
  walk(tree, false);
}

const UNWRAP_STRONG_CONTAINERS = new Set(['paragraph', 'tableCell', 'listItem', 'blockquote']);

function walk(node: Parent, inBodyContainer: boolean): void {
  const isTableRow = node.type === 'tableRow';
  const children = node.children as RootContent[];

  const cleanedInline =
    node.type === 'paragraph' ||
    node.type === 'tableCell' ||
    node.type === 'heading' ||
    node.type === 'strong'
      ? (stripParentheticalForeign(children as PhrasingContent[]) as RootContent[])
      : children;

  const nextChildren: RootContent[] = [];

  for (let i = 0; i < cleanedInline.length; i++) {
    const child = cleanedInline[i];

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
