import type { Root as HastRoot } from 'hast';

export interface TocItem {
  id: string;
  title: string;
  /** Nhãn số chương (I, II…) — rỗng với Dẫn nhập / Thư mục */
  numeral: string;
}

export interface Reference {
  n: number;
  /** Phần mô tả trước liên kết (có thể rỗng nếu nguồn chỉ có URL) */
  title: string;
  /** Văn bản hiển thị của liên kết (nguyên văn trong file .md) */
  linkText: string;
  url: string;
}

export interface CitationOccurrence {
  n: number;
  /** Ngữ cảnh 30 ký tự trước vị trí trích dẫn (phục vụ kiểm định) */
  context: string;
}

export interface MonographStats {
  words: number;
  readingMinutes: number;
  chapters: number;
  references: number;
  citations: number;
  tables: number;
  figures: number;
  steps: number;
}

export interface Monograph {
  title: string;
  subtitle: string;
  description: string;
  tree: HastRoot;
  toc: TocItem[];
  references: Reference[];
  citations: CitationOccurrence[];
  stats: MonographStats;
  /** Văn bản thuần của nguồn (đã bỏ base64, số trích dẫn) — dùng cho kiểm định */
  sourcePlainText: string;
}
