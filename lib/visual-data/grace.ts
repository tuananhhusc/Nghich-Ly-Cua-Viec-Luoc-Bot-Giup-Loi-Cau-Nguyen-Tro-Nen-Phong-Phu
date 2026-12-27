export interface GraceStage {
  id: 'overload' | 'filter' | 'depth';
  numeral: string;
  title: string;
  subtitle: string;
  tags: string[];
  description: string;
  sourceNote: string;
  cite: number[];
}

export const GRACE_STAGES: GraceStage[] = [
  {
    id: 'overload',
    numeral: 'I',
    title: 'Quá tải hình thức',
    subtitle: 'Tiếng ồn và gánh nặng tự đặt',
    tags: ['Lo âu', 'Hình thức rườm rà', 'Bổn phận sai lệch'],
    description:
      'Tâm lý “nhiều hơn mới tốt” chồng chất bài kinh, lịch đạo đức sao chép và cảm giác bổn phận sai lệch, khiến đời sống đức tin nặng nề và cạn kiệt niềm vui.',
    sourceNote: 'Suellen Brewster · Studies in the Spirituality of Jesuits (2008)',
    cite: [3, 6, 7],
  },
  {
    id: 'filter',
    numeral: 'II',
    title: 'Lược bớt & Thinh lặng',
    subtitle: 'Bộ lọc Bình tâm · Tantum Quantum (LT 23)',
    tags: ['Thinh lặng', 'Bình tâm', 'Phân định'],
    description:
      'Dùng mọi thụ tạo và việc đạo chừng nào giúp ngợi khen, phụng sự Thiên Chúa; can đảm buông bỏ chừng nào chúng gây chia trí hay quá tải để mở khoảng trống nội tâm.',
    sourceNote: 'Linh Thao, số 23 · Đức ái phân định (Hiến Pháp [582])',
    cite: [11, 15],
  },
  {
    id: 'depth',
    numeral: 'III',
    title: 'Chiều sâu Magis',
    subtitle: 'Không gian cho sự phong phú của ân sủng',
    tags: ['Tự do nội tâm', 'Hiện diện trọn vẹn', 'Gặp gỡ Thiên Chúa'],
    description:
      'Khi tiếng ồn cái tôi lắng xuống, tâm hồn chạm tới Thiên Chúa đang ở tâm điểm mọi sự, nhận lấy sự sống dồi dào (Ga 10,10) và “đôi cánh bay về phía Thiên Chúa”.',
    sourceNote: 'Cha Adolfo Nicolás, S.J. · Linh Thao, số 335',
    cite: [5, 6, 62],
  },
];
