export interface FunnelTier {
  level: number;
  title: string;
  ref: string;
  subtracted: string;
  depthGained: string;
  quote: string;
  quoteSource: string;
  cite: number[];
}

export const FUNNEL_TIERS: FunnelTier[] = [
  {
    level: 1,
    title: 'Suy niệm & Dọn lòng',
    ref: 'LT 2, 75',
    subtracted:
      'Lược bớt khối lượng thông tin, bình luận rườm rà từ bên ngoài và thói quen lao vào giờ cầu nguyện như một nhiệm vụ phải “hoàn thành”.',
    depthGained:
      'Chuyển từ thế giới dữ kiện sang tương quan tin tưởng “bạn hữu với bạn hữu”: dừng lại một Kinh Lạy Cha để đơn sơ ý thức Thiên Chúa đang nhìn ngắm mình.',
    quote: '“Không phải sự biết nhiều, nhưng chính sự cảm nếm bề trong mới làm thỏa mãn linh hồn.”',
    quoteSource: 'LT 2, 75',
    cite: [11, 69],
  },
  {
    level: 2,
    title: 'Dừng lại & Ôn lại',
    ref: 'LT 76, 62, 118',
    subtracted:
      'Chống lại “chủ nghĩa danh mục” và nhu cầu liên tục nạp thêm đoạn Kinh Thánh mới trong mỗi giờ nguyện.',
    depthGained:
      'Tự do dừng lại nghỉ ngơi ngay nơi điểm đã đánh động sâu xa, và quay trở về những điểm đã cảm thấy “an ủi hơn, sầu khổ hơn, hoặc có cảm nếm thiêng liêng lớn hơn”.',
    quote: '“Hễ gặp được điều mình ao ước tại một điểm nào, hãy yên lặng dừng lại nghỉ ngơi ở đó mà không vội vàng bước tiếp.”',
    quoteSource: 'LT 76, 62, 118 đến 120',
    cite: [11, 39, 68],
  },
  {
    level: 3,
    title: 'Áp dụng Ngũ Quan',
    ref: 'LT 121 đến 126',
    subtracted:
      'Làm lắng dịu dần hoạt động ồn ào, phân tích kéo dài của trí nhớ, lý trí và trí tưởng tượng.',
    depthGained:
      'Đi vào trạng thái “ít suy nghĩ hơn, ít tưởng tượng hơn, hiện hữu nhiều hơn”, tiếp xúc trực tiếp và ấm áp với mầu nhiệm bằng năm giác quan nội tâm (Franz Jalics, S.J.).',
    quote: '“Ít suy nghĩ hơn, ít tưởng tượng hơn, hiện hữu nhiều hơn trước Nhan Thiên Chúa.”',
    quoteSource: 'Franz Jalics, S.J. · LT 121 đến 126',
    cite: [64],
  },
  {
    level: 4,
    title: 'Chiêm niệm từng từ',
    ref: 'LT 249 đến 257',
    subtracted:
      'Buông bỏ áp lực phải đọc trọn vẹn hay đọc cho hết toàn bộ bài kinh quen thuộc (Kinh Lạy Cha, Kính Mừng, Lạy Linh Hồn Chúa Kitô).',
    depthGained:
      'Dừng lại nhấm nháp ý nghĩa từng từ bao lâu còn thấy ý vị và an ủi; nếu chỉ một hoặc hai từ đã đủ cho trọn một giờ đồng hồ, cứ bình an dừng lại ở đó.',
    quote: '“Nếu chỉ một hoặc hai từ đã đủ cho trọn một giờ đồng hồ, ta cứ bình an dừng tại đó mà không cần bận tâm đọc cho hết bài kinh.”',
    quoteSource: 'LT 254 · Cách cầu nguyện thứ hai',
    cite: [11, 74],
  },
  {
    level: 5,
    title: 'Nhịp thở & Chiêm niệm đơn sơ',
    ref: 'LT 258 đến 260, 234',
    subtracted:
      'Lược bỏ chuỗi lời nói dày đặc và sự vận hành tích cực của trí nhớ, lý trí, ý chí, chỉ còn một từ duy nhất giữa hai hơi thở.',
    depthGained:
      'Sự tĩnh lặng thuần khiết và ánh nhìn đơn sơ, yêu mến hướng trực tiếp về chính Ngôi Vị Thiên Chúa, không còn bị phân tán bởi những điều bên ngoài Ngài.',
    quote: '“Giữa hai hơi thở chỉ đọc thầm một từ duy nhất… hướng ánh nhìn đơn sơ và yêu mến về chính Ngôi Vị Thiên Chúa.”',
    quoteSource: 'LT 258, 234',
    cite: [11, 40, 64],
  },
];

export interface TimelineMilestone {
  id: string;
  year: string;
  shortLabel: string;
  title: string;
  category: 'warning' | 'moderation' | 'caritas';
  categoryLabel: string;
  headline: string;
  context: string;
  guidance: string;
  cite: number[];
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'manresa',
    year: '1522 đến 1523',
    shortLabel: 'Manresa',
    title: 'Kinh nghiệm tại Manresa',
    category: 'warning',
    categoryLabel: 'Cảnh báo thái quá',
    headline: 'Bài học xương máu từ khổ chế cực đoan đến ơn soi sáng Cardoner',
    context:
      'Trong gần một năm đầu tại Manresa, Thánh Inhã quỳ cầu nguyện 7 giờ mỗi ngày, đánh tội hằng đêm và nhịn ăn uống hoàn toàn suốt một tuần, dẫn tới cơn bối rối lương tâm dữ dội.',
    guidance:
      'Sau ơn soi sáng bên sông Cardoner, ngài nhận ra “Thiên Chúa đối xử với ngài như một thầy giáo dạy đứa trẻ nhỏ”, dứt khoát từ bỏ khổ chế cực đoan để đón nhận sự điều độ và bình an nội tâm.',
    cite: [4, 14],
  },
  {
    id: 'rejadell',
    year: '1536',
    shortLabel: 'T. Rejadell',
    title: 'Nữ tu Teresa Rejadell',
    category: 'moderation',
    categoryLabel: 'Giáo huấn điều độ',
    headline: 'Bình tĩnh trước chia trí thay vì căng thẳng chống chọi',
    context:
      'Hai bức thư từ Venice (18/06 và 11/09/1536) gửi nữ tu dòng Biển Đức tại tu viện Santa Clara, Barcelona, khi bà lo âu, bối rối lương tâm và đặt kỳ vọng thiếu thực tế về sự tập trung tuyệt đối.',
    guidance:
      'Trấn an rằng ngay cả Thánh Phêrô và Phaolô cũng không tránh khỏi mọi tư tưởng chia trí; đạt được rất nhiều chỉ bằng việc bình tĩnh không bận tâm đến chúng thay vì căng thẳng chống chọi.',
    cite: [52, 53],
  },
  {
    id: 'coimbra',
    year: '1547',
    shortLabel: 'Coimbra',
    title: 'Học viên tại Coimbra (Thư 9)',
    category: 'warning',
    categoryLabel: 'Cảnh báo thái quá',
    headline: 'Bốn tác hại của nhiệt thành thiếu tiết độ và hình ảnh con thuyền quá tải',
    context:
      'Gửi các Cha và Thầy đang theo học tại Coimbra, những người nhiệt thành quá mức trong việc hãm mình và thực hành đạo đức đến mức đe dọa sức khỏe và việc học.',
    guidance:
      'Dẫn Gv 7,16 (“Đừng công chính thái quá”), ví người kiệt sức như con ngựa gục ngã sớm và con thuyền chất quá tải sẽ chìm; khuyên giữ gìn thân xác, đền thờ Chúa, và chuyển hãm mình sang vâng phục.',
    cite: [51],
  },
  {
    id: 'borja',
    year: '1548',
    shortLabel: 'F. de Borja',
    title: 'Công tước Francisco de Borja',
    category: 'moderation',
    categoryLabel: 'Giáo huấn điều độ',
    headline: 'Cắt giảm một nửa thời gian cầu nguyện và ngưng phạt xác đổ máu',
    context:
      'Thư từ Roma (20/09/1548) gửi Công tước Gandía, người đang dành quá nhiều giờ cho cầu nguyện, ăn chay nghiêm ngặt và phạt xác khắc nghiệt.',
    guidance:
      'Khuyên giảm một nửa thời gian làm các việc thiêng liêng để học tập và chu toàn bổn phận; ngưng ngay mọi hình thức phạt xác gây đổ dù một giọt máu; giữ “tâm trí khỏe mạnh trong thân xác khỏe mạnh” để phụng sự Chúa hơn.',
    cite: [10],
  },
  {
    id: 'brandao',
    year: '1551',
    shortLabel: 'A. Brandão',
    title: 'Học viên Antonio Brandão (Thư 15)',
    category: 'moderation',
    categoryLabel: 'Giáo huấn điều độ',
    headline: 'Giới hạn 1 giờ cầu nguyện và sống chiêm niệm trong hoạt động',
    context:
      'Thư từ Roma (01/06/1551) gửi đại diện học viên Dòng Tên tại Bồ Đào Nha trước thắc mắc học viên đang học cần dành bao nhiêu giờ cầu nguyện mỗi ngày.',
    guidance:
      'Giới hạn học viên chưa linh mục ở mức 1 giờ mỗi ngày ngoài Thánh lễ; tập tìm thấy Chúa trong mọi sự để chuẩn bị tâm hồn đón nhận cuộc viếng thăm lớn lao của Chúa ngay trong lời nguyện ngắn ngủi.',
    cite: [9],
  },
  {
    id: 'constitutions',
    year: '~1550s',
    shortLabel: 'Hiến Pháp',
    title: 'Hiến Pháp Dòng Tên [582]',
    category: 'caritas',
    categoryLabel: 'Discreta Caritas',
    headline: 'Đức ái biết biện phân làm nguyên tắc lập pháp tối cao',
    context:
      'Hiến Pháp Phần VI, chương 3, số 1 [582] (ban hành hoàn chỉnh năm 1559 trên nền tảng bản văn của Thánh Inhã) nhằm định chế khung cầu nguyện, học tập và khổ chế cho tu sĩ.',
    guidance:
      'Từ chối áp đặt khung giờ cứng nhắc; đặt nguyên tắc tối cao là Discreta Caritas (đức ái biết biện phân) với sự trao đổi cùng cha giải tội, tránh cả quá sức làm hại sứ vụ lẫn buông lỏng khiến tâm hồn nguội lạnh.',
    cite: [15],
  },
];
