export type CompassZone = 'excess' | 'middle' | 'acedia';

export interface CompassColumn {
  zone: CompassZone;
  badge: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  rows: {
    soulState: string;
    motivation: string;
    ignatianRule: string;
    fruits: string;
  };
}

export const COMPASS_COLUMNS: CompassColumn[] = [
  {
    zone: 'excess',
    badge: 'Thái quá',
    title: 'Nhiệt thành quá tải',
    subtitle: 'Magis giả tạo / Chồng chất việc đạo',
    rows: {
      soulState:
        'Bồn chồn, vội vã, mệt mỏi thân xác và tinh thần; nhồi nhét quá nhiều việc đạo khiến giờ cầu nguyện nặng nề.',
      motivation:
        'Chạy theo cảm giác bổn phận giả tạo, áp đặt cách cầu nguyện của người khác, muốn tự lập công bằng số lượng.',
      ignatianRule:
        'Hiến Pháp 582 và Thư gửi Borja (1548): Không để việc cầu nguyện hay khổ chế quá mức làm suy yếu sức khỏe và cản trở việc giúp đỡ tha nhân.',
      fruits:
        'Dễ kiệt sức (cháy sớm ở tuổi 35 thay vì phụng sự Chúa bền bỉ 80 năm), mất sự chiêm niệm sâu lắng.',
    },
  },
  {
    zone: 'middle',
    badge: 'Trung đạo Inhã',
    title: 'Lược bớt đích thực',
    subtitle: 'Đức ái phân định (Discreta Caritas)',
    featured: true,
    rows: {
      soulState:
        'Bình an, tĩnh lặng và tự do nội tâm trong thời gian an ủi thiêng liêng (Linh Thao 316).',
      motivation:
        'Ước muốn “cảm nếm bề trong” (Linh Thao 2), hiện diện trọn vẹn hơn với Chúa và thanh thoát cho sứ vụ.',
      ignatianRule:
        'Hiến Pháp 582 và Nguyên tắc “một vào, một ra”: Cắt giảm trong bình an những việc đạo không còn sinh hoa trái dưới sự hướng dẫn của Chúa Thánh Thần.',
      fruits:
        'Tự do thiêng liêng lớn hơn, kết hiệp sâu xa hơn với Chúa; thân xác và tâm trí khỏe mạnh để phục vụ lâu dài.',
    },
  },
  {
    zone: 'acedia',
    badge: 'Bất cập',
    title: 'Sầu khổ & Lười biếng',
    subtitle: 'Rút lui / Acedia thiêng liêng',
    rows: {
      soulState:
        'Đêm tối tâm hồn, khô khan, buồn tẻ, xáo trộn (Linh Thao 317); chỉ muốn “ở bất cứ đâu ngoại trừ nơi đây” (Acedia).',
      motivation:
        'Muốn trốn tránh thử thách, chiều theo cám dỗ rút ngắn giờ nguyện, để tinh thần nguội lạnh và đam mê thấp hèn trỗi dậy.',
      ignatianRule:
        'Linh Thao 12, 13, 318, 319: Tuyệt đối không thay đổi quyết định khi đang sầu khổ; hành động ngược lại (agere contra), ở lại quá giờ một chút.',
      fruits:
        'Nếu bỏ cuộc sẽ xa cách Chúa và không hoàn thành điều thiện; nếu kiên trì vượt qua sẽ trưởng thành và vững mạnh hơn.',
    },
  },
];

export const COMPASS_ROW_LABELS: Array<{ key: keyof CompassColumn['rows']; label: string }> = [
  { key: 'soulState', label: 'Trạng thái tâm hồn' },
  { key: 'motivation', label: 'Động lực' },
  { key: 'ignatianRule', label: 'Quy tắc Inhã' },
  { key: 'fruits', label: 'Hoa trái / Hệ quả' },
];

export interface DiscernmentScenario {
  id: string;
  number: number;
  tabLabel: string;
  verdict: string;
  verdictTone: CompassZone;
  sourcePill: string;
  situation: string;
  diagnosis: string;
  action: string;
  cite: number[];
}

export const DISCERNMENT_SCENARIOS: DiscernmentScenario[] = [
  {
    id: 'overload',
    number: 1,
    tabLabel: 'Quá tải vì bổn phận',
    verdict: 'Nên lược bớt trong bình an',
    verdictTone: 'middle',
    sourcePill: 'Hiến Pháp 582 · Suellen Brewster',
    situation:
      'Bạn duy trì hàng loạt việc đạo đức (nhiều chuỗi kinh, sách suy niệm, giờ đọc dài) chủ yếu vì sợ có lỗi nếu bỏ, nhưng nhận ra mình luôn vội vã “đọc cho xong” và không còn chạm tới trái tim.',
    diagnosis:
      'Đây là dấu hiệu của cảm giác bổn phận sai lệch và “Magis giả tạo”. Khi cầu nguyện trở thành gánh nặng làm suy kiệt niềm vui, việc chất chồng số lượng đang che khuất không gian cho ân sủng.',
    action:
      'Trong một thời điểm tâm hồn bình an, hãy rà soát bằng Phút Hồi Tâm và 15 phút Xét gẫm (LT 77); can đảm loại bỏ việc đạo không còn sinh hoa trái và áp dụng nguyên tắc “thêm một, bớt một” trong giới hạn 24 giờ mỗi ngày.',
    cite: [7, 15],
  },
  {
    id: 'dryness',
    number: 2,
    tabLabel: 'Khô khan muốn bỏ giờ nguyện',
    verdict: 'Không được cắt giảm, kiên trì agere contra',
    verdictTone: 'acedia',
    sourcePill: 'Linh Thao 12, 13, 318, 319 · ĐTC Phanxicô',
    situation:
      'Mới ngồi cầu nguyện được 15 phút trên kế hoạch 1 giờ, bạn cảm thấy cực kỳ chán nản, trống rỗng và chợt nảy ra hàng loạt việc “khẩn cấp” cần làm ngay. Bạn tự nhủ: “Ít mà chất, thôi dừng sớm hôm nay”.',
    diagnosis:
      'Đây là cơn sầu khổ thiêng liêng và lười biếng (Acedia, muốn làm bất cứ việc gì ngoại trừ điều đang được trao phó). ĐTC Phanxicô lưu ý: kẻ cám dỗ dùng sự chán nản để làm ta nản lòng và tìm mọi cách rút ngắn giờ cầu nguyện (Linh Thao 12). Dùng lý do “lược bớt” lúc này là rơi vào bẫy của sầu khổ.',
    action:
      'Tuyệt đối không thay đổi quyết định cầu nguyện giữa cơn sầu khổ (Linh Thao 318). Hãy hành động ngược lại (agere contra, Linh Thao 319): kiên trì ở lại trọn giờ và nán lại thêm một chút quá một giờ để toàn thắng cám dỗ (Linh Thao 13). Chỉ đánh giá lại lịch cầu nguyện khi sự bình an đã trở lại.',
    cite: [11, 16, 18, 87],
  },
  {
    id: 'mission',
    number: 3,
    tabLabel: 'Sở thích cầu nguyện và Sứ vụ',
    verdict: 'Điều chỉnh theo điều thiện phổ quát hơn',
    verdictTone: 'excess',
    sourcePill: 'Thư gửi Borja 1548 · Hiến Pháp 582',
    situation:
      'Bạn rất yêu thích dành thật nhiều giờ tĩnh nguyện riêng tư hoặc công việc âm thầm hợp sở thích, nhưng việc ấy khiến bạn kiệt sức, thiếu ngủ và bỏ dở trách nhiệm học tập, gia đình hay nhu cầu cấp bách của cộng đoàn.',
    diagnosis:
      'Gắn bó quá mức với hình thức đạo đức ưa thích có thể làm lệch hướng khỏi “điều thiện phổ quát hơn” (Hiến Pháp [622 đến 623]). Thánh Inhã khẳng định: hưởng nếm Chúa trong nhiều thời điểm và nơi chốn khác nhau là một nhân đức cao trọng hơn chỉ gặp Ngài ở một nơi duy nhất.',
    action:
      'Vận dụng đức ái phân định (Discreta Caritas, Hiến Pháp 582) và tham khảo cha giải tội hoặc người đồng hành: tinh giản thời lượng giờ nguyện riêng như lời khuyên gửi Công tước Borja (1548), đồng thời luyện tập “tìm thấy Chúa trong mọi sự” ngay giữa việc học và phục vụ.',
    cite: [1, 6, 9, 10, 15],
  },
];
