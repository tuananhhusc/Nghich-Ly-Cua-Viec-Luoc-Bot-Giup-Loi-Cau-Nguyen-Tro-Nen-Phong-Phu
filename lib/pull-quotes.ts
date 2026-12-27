/**
 * Khung trích dẫn nổi (pull-quote), khớp với các câu trích nguyên văn trong bài.
 */
export interface PullQuote {
  id: string;
  text: string;
  original?: string;
  source: string;
}

export const PULL_QUOTES: PullQuote[] = [
  {
    id: 'borja',
    text: 'Chắc chắn có thể hưởng nếm Chúa trong nhiều thời điểm và nơi chốn khác nhau là một nhân đức cao trọng hơn của linh hồn, và là một ân sủng lớn lao hơn so với việc chỉ gặp Ngài ở một nơi duy nhất',
    source: 'Thư gửi Công tước Francisco de Borja, 1548',
  },
  {
    id: 'brandao',
    text: 'bài tập tuyệt hảo giúp chuẩn bị tâm hồn đón nhận những cuộc viếng thăm lớn lao của Chúa, ngay cả trong những lời cầu nguyện khá ngắn ngủi',
    source: 'Thư gửi Antonio Brandão, 1551',
  },
  {
    id: 'coimbra',
    text: 'con ngựa bị vắt kiệt sức ngay trong những ngày đầu thường sẽ không đi hết chặng đường, và rốt cuộc phải có người khác lo chăm sóc cho nó',
    source: 'Thư gửi cộng đoàn học viên tại Coimbra, Thư 9',
  },
  {
    id: 'lt2',
    text: 'bởi vì không phải sự biết nhiều, nhưng chính sự cảm nếm bề trong mới làm thỏa mãn linh hồn',
    original: 'No el mucho saber harta y satisface al ánima, mas el sentir y gustar de las cosas internamente',
    source: 'Linh Thao, số 2',
  },
  {
    id: 'lt76',
    text: 'hễ gặp được điều mình ao ước tại một điểm nào, người cầu nguyện hãy yên lặng dừng lại nghỉ ngơi ở đó mà không vội vàng bước tiếp cho tới khi mãn nguyện',
    source: 'Theo Linh Thao, số 76',
  },
  {
    id: 'lt318',
    text: 'Trong thời gian sầu khổ, đừng bao giờ thay đổi điều gì; nhưng phải kiên vững và bền lòng trong những quyết tâm và quyết định đã có vào ngày trước khi xảy đến sự sầu khổ ấy, hoặc trong quyết định đã có khi được an ủi trước đó',
    source: 'Linh Thao, số 318, Quy tắc thứ năm',
  },
];
