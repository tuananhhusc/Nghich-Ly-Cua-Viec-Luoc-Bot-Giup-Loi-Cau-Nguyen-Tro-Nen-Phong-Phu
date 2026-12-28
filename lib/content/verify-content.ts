import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { visit } from 'unist-util-visit';
import type { Element } from 'hast';

import { buildMonograph, extractBodyText } from './pipeline';
import { GLOSSARY } from '../glossary';

function sha256(filePath: string): string {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function norm(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function fail(msg: string): never {
  console.error(`❌ VERIFY FAILED: ${msg}`);
  process.exit(1);
}

/* ---------- WCAG 2.1 contrast helper ---------- */
function hexToLum(hex: string): number {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = hexToLum(fg);
  const l2 = hexToLum(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function main() {
  const root = process.cwd();
  const origPath = path.join(root, 'Mg.md');
  const contentPath = path.join(root, 'content', 'magis-linh-dao-i-nha.md');

  if (!fs.existsSync(contentPath)) fail('Thiếu content/magis-linh-dao-i-nha.md');
  if (fs.existsSync(origPath)) {
    const h1 = sha256(origPath);
    const h2 = sha256(contentPath);
    if (h1 !== h2) fail(`SHA-256 lệch giữa Mg.md (${h1}) và content/ (${h2})`);
    console.log(`✓ SHA-256 file nguồn gốc nguyên vẹn: ${h2.slice(0, 16)}…`);
  }

  const raw = fs.readFileSync(contentPath, 'utf8');
  const monograph = buildMonograph(raw);

  // 1. Khớp văn bản đã qua chuẩn hóa đọc (không dấu –, -, —; không chú thích tiếng Anh thừa; không in đậm thân bài)
  const renderedText = norm(extractBodyText(monograph.tree));
  const sourceText = norm(monograph.sourcePlainText);

  if (renderedText !== sourceText) {
    let diffAt = 0;
    while (diffAt < renderedText.length && diffAt < sourceText.length && renderedText[diffAt] === sourceText[diffAt]) {
      diffAt++;
    }
    console.error('--- SOURCE ---', JSON.stringify(sourceText.slice(Math.max(0, diffAt - 40), diffAt + 80)));
    console.error('--- RENDER ---', JSON.stringify(renderedText.slice(Math.max(0, diffAt - 40), diffAt + 80)));
    fail(`Văn bản render lệch so với nguồn đã chuẩn hóa tại ký tự #${diffAt}`);
  }

  // 2. Xác nhận 0 dấu –, -, —, 0 dấu ngoặc kép “ ” " và 0 ký tự Markdown thừa trong thân bài
  const badDash = renderedText.match(/[\u2014\u2013-]/);
  if (badDash && badDash.index !== undefined) {
    const ctx = renderedText.slice(Math.max(0, badDash.index - 25), badDash.index + 25);
    fail(`Vẫn còn dấu gạch ngang "${badDash[0]}" trong nội dung: "${ctx}"`);
  }
  const badQuote = renderedText.match(/[\u201C\u201D"]/);
  if (badQuote && badQuote.index !== undefined) {
    const ctx = renderedText.slice(Math.max(0, badQuote.index - 25), badQuote.index + 25);
    fail(`Vẫn còn dấu ngoặc kép "${badQuote[0]}" trong nội dung: "${ctx}"`);
  }
  if (renderedText.includes('*') || renderedText.includes('〔') || renderedText.includes('〕')) {
    fail('Phát hiện ký tự Markdown thừa (`*`, `〔`, `〕`) lọt vào văn bản hiển thị!');
  }

  // 3. Xác nhận 0 cụm chú thích ngoại ngữ trong ngoặc đơn còn sót
  const forbiddenGlosses = [
    'less is more',
    'work smarter, not harder',
    'counterfeit Ignatian service',
    '(burnout)',
    '(scruples)',
    '(checklist)',
    '(Examen)',
    'false sense of obligation',
    'One in, one out',
    'progressive simplification',
    'discriminating charity',
    'contemplatives in action',
    '(discreta caritas)',
    '(sentir y gustar)',
    '(no el mucho saber)',
    '(acedia)',
    '(tantum quantum)',
    '(indiferentes)',
    '(kenosis)',
    '(entre un anhélito y otro)',
    'por compás',
  ];
  for (const g of forbiddenGlosses) {
    if (renderedText.toLowerCase().includes(g.toLowerCase())) {
      fail(`Vẫn còn cụm ngoại ngữ chưa xóa: "${g}"`);
    }
  }

  // 4. Xác nhận 0 thẻ <strong> trong nội dung thân bài
  let strongCount = 0;
  visit(monograph.tree, 'element', (node: Element) => {
    if (node.tagName === 'strong') strongCount++;
  });
  if (strongCount > 0) {
    fail(`Vẫn còn ${strongCount} thẻ <strong> in đậm trong nội dung bài viết!`);
  }
  console.log(`✓ Nội dung đã chuẩn hóa sạch: ${renderedText.length.toLocaleString('en-US')} ký tự · 0 dấu –, -, — · 0 ngoặc kép “” · 0 chú thích ngoại ngữ trong ngoặc · 0 thẻ in đậm <strong>.`);

  // 5. Kiểm tra cấu trúc bắt buộc
  const s = monograph.stats;
  if (s.chapters !== 5) fail(`Kỳ vọng 5 chương, nhận ${s.chapters}`);
  if (s.tables !== 2) fail(`Kỳ vọng 2 bảng, nhận ${s.tables}`);
  if (s.figures !== 3) fail(`Kỳ vọng 3 figure, nhận ${s.figures}`);
  if (s.steps !== 5) fail(`Kỳ vọng 5 bước thực hành, nhận ${s.steps}`);
  if (s.references !== 92) fail(`Kỳ vọng 92 nguồn trích dẫn, nhận ${s.references}`);

  const tableRows: number[] = [];
  visit(monograph.tree, 'element', (node: Element) => {
    if (node.tagName === 'tbody') {
      const rows = node.children.filter((c) => c.type === 'element' && c.tagName === 'tr').length;
      tableRows.push(rows);
    }
  });
  if (tableRows[0] !== 5 || tableRows[1] !== 6) {
    fail(`Số hàng bảng không khớp: [${tableRows.join(', ')}] (kỳ vọng [5, 6])`);
  }
  console.log(`✓ Cấu trúc đầy đủ: 5 chương · 2 bảng (5 & 6 hàng) · 5 bước · 3 biểu đồ · 92 nguồn · ${monograph.citations.length} lượt trích dẫn.`);

  for (const c of monograph.citations) {
    if (c.n < 1 || c.n > 92) fail(`Số trích dẫn ngoài phạm vi: ${c.n}`);
  }

  // 6. Kiểm tra đủ các mốc Linh Thao & Hiến Pháp quan trọng
  const requiredTokens = [
    'số 23', 'số 97', 'số 167', '622 đến 623', 'LT 2', 'LT 75', 'LT 76', 'LT 62', '118 đến 120',
    'LT 121 đến 126', 'LT 234', 'LT 249 đến 257', 'LT 254', 'LT 258 đến 260', 'LT 258', 'LT 335',
    'LT 77', 'số 18', 'LT 12 đến 13', 'LT 12', 'LT 13', 'LT 318', 'LT 319', '[582]',
    'ít hơn lại là nhiều hơn', 'đức ái phân định', 'lười biếng thiêng liêng', 'AMDG',
  ];
  for (const tok of requiredTokens) {
    if (!renderedText.includes(tok)) fail(`Thiếu cụm bắt buộc trong thân bài: "${tok}"`);
  }
  console.log(`✓ Đầy đủ ${requiredTokens.length} mốc Linh Thao, Hiến Pháp & trích dẫn nguyên ngữ.`);

  // 7. Kiểm tra glossary terms đã được gắn
  const glossSeen = new Set<string>();
  visit(monograph.tree, 'element', (node: Element) => {
    if (node.tagName === 'm-gloss' && typeof node.properties?.dataTerm === 'string') {
      glossSeen.add(node.properties.dataTerm);
    }
  });
  const missingGloss = GLOSSARY.map((g) => g.id).filter((id) => !glossSeen.has(id));
  if (missingGloss.length > 0) {
    fail(`Chưa gắn được marginalia cho thuật ngữ: ${missingGloss.join(', ')}`);
  }
  console.log(`✓ Cả ${glossSeen.size}/${GLOSSARY.length} thuật ngữ chú giải đều đã được gắn trong thân bài.`);

  // 8. Kiểm tra tương phản WCAG AA
  const contrastChecks: Array<[string, string, string, number]> = [
    ['Light ink / page', '#1E1B18', '#FAF8F4', 4.5],
    ['Light ink-2 / page', '#5C554C', '#FAF8F4', 4.5],
    ['Light crimson / page', '#7A1F2B', '#FAF8F4', 4.5],
    ['Light peace / page', '#234567', '#FAF8F4', 4.5],
    ['Light excess / page', '#B45309', '#FAF8F4', 4.5],
    ['Light acedia / page', '#991B1B', '#FAF8F4', 4.5],
    ['Light gold / page (large/UI)', '#A67C37', '#FAF8F4', 3.0],
    ['Dark ink / page', '#EAE4D9', '#141210', 4.5],
    ['Dark ink-2 / page', '#B5AC9E', '#141210', 4.5],
    ['Dark crimson / page', '#D16674', '#141210', 4.5],
    ['Dark gold / page', '#C9A45C', '#141210', 4.5],
    ['Dark peace / surface', '#8FB3D9', '#1E1B18', 4.5],
    ['Dark excess / surface', '#E0A050', '#1E1B18', 4.5],
    ['Dark acedia / surface', '#E58080', '#1E1B18', 4.5],
  ];
  for (const [label, fg, bg, min] of contrastChecks) {
    const r = contrastRatio(fg, bg);
    if (r < min) fail(`Tương phản ${label} (${fg} trên ${bg}) = ${r.toFixed(2)}:1 < ${min}:1`);
  }
  console.log(`✓ Toàn bộ ${contrastChecks.length} cặp màu Light/Dark đạt chuẩn tương phản WCAG AA.`);

  // 9. Kiểm tra bản HTML prerender của Next.js
  const htmlFlag = process.argv.indexOf('--html');
  if (htmlFlag !== -1 && process.argv[htmlFlag + 1]) {
    const htmlPath = path.resolve(root, process.argv[htmlFlag + 1]);
    if (!fs.existsSync(htmlPath)) fail(`Không tìm thấy file HTML: ${htmlPath}`);
    const html = fs.readFileSync(htmlPath, 'utf8');
    const htmlChecks = [
      'Bản Chất Đích Thực Của Magis',
      'Nền Tảng Lịch Sử',
      'Kiến Trúc Của Sự Lược Bớt Ngay Trong Lòng Sách Linh Thao',
      'Thực Hành Lược Bớt Để Giải Phóng Đời Sống Cầu Nguyện Hôm Nay',
      'Ranh Giới Phân Định',
      'đôi cánh nâng ta bay về phía Thiên Chúa',
      'id="ref-1"',
      'id="ref-92"',
      'No el mucho saber harta y satisface al ánima',
      'Ad Majorem Dei Gloriam',
    ];
    for (const needle of htmlChecks) {
      if (!html.includes(needle)) fail(`HTML prerender thiếu: "${needle}"`);
    }
    if (html.includes('data:image/png;base64')) {
      fail('HTML prerender vẫn chứa ảnh base64 nặng từ file nguồn!');
    }
    console.log(`✓ HTML prerender (${path.basename(htmlPath)}) đạt toàn bộ ${htmlChecks.length} kiểm định, 0 base64 thừa.`);
  }
}

main();
