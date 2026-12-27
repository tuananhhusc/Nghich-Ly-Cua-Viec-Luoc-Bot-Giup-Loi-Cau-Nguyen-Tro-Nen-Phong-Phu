import type { ReactNode } from 'react';

interface BookTableProps {
  'data-caption'?: string;
  children?: ReactNode;
}

/**
 * Bảng học thuật kiểu Booktabs thuần: chỉ dùng đường kẻ ngang trên/dưới đậm
 * và đường phân cách đầu bảng mảnh, không đóng khung hộp bo góc hay đổ bóng.
 */
export function BookTable({ 'data-caption': caption, children }: BookTableProps) {
  return (
    <div className="booktable-wrap">
      {caption && (
        <p className="font-ui mb-2.5 text-[12.5px] font-medium text-ink-2">
          {caption}
        </p>
      )}
      <div
        className="booktable-scroll"
        role="region"
        tabIndex={0}
        aria-label={caption || 'Bảng so sánh học thuật'}
      >
        <table className="booktable">{children}</table>
      </div>
      <p className="no-print font-ui mt-1.5 text-right text-[11px] text-ink-2 md:hidden" aria-hidden="true">
        Kéo ngang để xem đủ các cột
      </p>
    </div>
  );
}
