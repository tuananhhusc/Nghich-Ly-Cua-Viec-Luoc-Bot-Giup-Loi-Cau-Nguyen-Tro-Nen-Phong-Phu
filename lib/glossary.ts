/**
 * Chú giải thuật ngữ & tham chiếu Linh Thao.
 */
export interface GlossEntry {
  id: string;
  label: string;
  kicker: string;
  note: string;
  cite: number[];
  match: RegExp;
}

export const GLOSSARY: GlossEntry[] = [
  {
    id: 'magis',
    label: 'Magis',
    kicker: 'Latinh · “hơn”, “ở mức độ cao hơn”',
    note: 'Không phải làm nhiều hơn, mà là chọn “điều thiện phổ quát hơn” và đi vào chiều sâu của tương quan với Thiên Chúa (B. Geger, S.J.).',
    cite: [1, 2],
    match: /\bMagis\b/,
  },
  {
    id: 'amdg',
    label: 'AMDG',
    kicker: 'Ad Majorem Dei Gloriam',
    note: '“Cho Vinh Danh Chúa Hơn”, châm ngôn của Dòng Tên; trong Hiến Pháp (số 622 đến 623) trở thành tiêu chuẩn phân định: sự thiện càng phổ quát càng mang tính thần linh.',
    cite: [1],
    match: /Ad Majorem Dei Gloriam|\bAMDG\b/,
  },
  {
    id: 'tantum-quantum',
    label: 'tantum quantum',
    kicker: 'Linh Thao 23 · “chừng nào… chừng nấy”',
    note: 'Nguyên tắc sử dụng thụ tạo: dùng chừng nào chúng giúp đạt cùng đích, buông bỏ chừng nào chúng cản trở, nền tảng của thái độ bình tâm (indiferentes).',
    cite: [11],
    match: /tantum quantum/,
  },
  {
    id: 'discreta-caritas',
    label: 'discreta caritas',
    kicker: 'Đức ái phân định · Juan Polanco',
    note: 'Philip Endean lưu ý nên hiểu là “đức ái biết biện phân” hơn là “đức ái dè dặt”; điều chỉnh nhịp cầu nguyện theo hoàn cảnh, sức khỏe và sứ vụ (Hiến Pháp 209, 237, 269, 582).',
    cite: [15],
    match: /discreta caritas/i,
  },
  {
    id: 'agere-contra',
    label: 'agere contra',
    kicker: 'Latinh · “hành động ngược lại”',
    note: 'Đáp trả cơn cám dỗ bằng việc làm ngược với điều nó đề nghị; trong sầu khổ, ở lại cầu nguyện lâu hơn một chút thay vì rút ngắn (Linh Thao 13, 319).',
    cite: [11, 87],
    match: /agere contra|hành động ngược lại/i,
  },
  {
    id: 'acedia',
    label: 'acedia',
    kicker: 'Lười biếng thiêng liêng',
    note: 'Rob Marsh, S.J. định nghĩa là “ước muốn được ở bất cứ đâu khác trừ nơi này, và làm bất cứ việc gì khác trừ điều duy nhất đang được trao phó”, dẫn tới phân tán và né tránh hiện tại.',
    cite: [18],
    match: /\bacedia\b/i,
  },
  {
    id: 'lt-2',
    label: 'LT 2',
    kicker: 'Linh Thao · Chú dẫn thứ hai',
    note: '“No el mucho saber harta y satisface al ánima, mas el sentir y gustar de las cosas internamente”: người hướng dẫn chỉ trình bày vắn tắt để thao viên tự cảm nếm bề trong.',
    cite: [11],
    match: /LT 2(?![\d])/,
  },
  {
    id: 'lt-23',
    label: 'LT 23',
    kicker: 'Linh Thao · Nguyên Lý và Nền Tảng',
    note: 'Con người được dựng nên để ngợi khen, tôn kính và phụng sự Thiên Chúa; mọi thụ tạo là phương tiện được dùng tantum quantum, hướng tới chọn lựa “điều giúp ích hơn”.',
    cite: [11],
    match: /LT 23(?!\d)|số 23(?!\d)/,
  },
  {
    id: 'lt-75-76',
    label: 'LT 75, 76',
    kicker: 'Linh Thao · Điều phụ thêm thứ ba và thứ tư',
    note: 'Dừng lại một Kinh Lạy Cha để ý thức Thiên Chúa đang nhìn ngắm mình (75); gặp được điều mình ao ước thì ở lại đó, không vội bước tiếp (76).',
    cite: [11, 69],
    match: /LT 7[56](?!\d)/,
  },
  {
    id: 'lt-258',
    label: 'LT 258',
    kicker: 'Linh Thao · Cách cầu nguyện thứ ba (por compás)',
    note: 'Thầm thưa một từ duy nhất giữa hai nhịp thở (entre un anhélito y otro), mức giản lược tinh khiết nhất của lời kinh.',
    cite: [11, 40],
    match: /LT 258(?!\d)/,
  },
  {
    id: 'lt-318',
    label: 'LT 318',
    kicker: 'Linh Thao · Quy tắc phân định thứ năm (Tuần I)',
    note: '“Trong thời gian sầu khổ, đừng bao giờ thay đổi điều gì”: chỉ tinh giản lịch cầu nguyện khi tâm hồn bình an, không bao giờ giữa cơn sầu khổ.',
    cite: [87, 16],
    match: /LT 318(?!\d)/,
  },
  {
    id: 'hp-582',
    label: 'Hiến Pháp [582]',
    kicker: 'Hiến Pháp Dòng Tên · Phần VI, ch. 3, số 1',
    note: 'Không áp đặt khung giờ cầu nguyện cứng nhắc; nguyên tắc tối cao là discreta caritas, tránh cả quá sức làm hại sứ vụ lẫn buông lỏng khiến tâm hồn nguội lạnh.',
    cite: [15],
    match: /\[582\]|số 582(?!\d)/,
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossEntry> = Object.fromEntries(GLOSSARY.map((g) => [g.id, g]));
