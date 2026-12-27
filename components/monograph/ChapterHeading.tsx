import type { ReactNode } from 'react';

interface ChapterHeadingProps {
  id?: string;
  'data-numeral'?: string;
  children?: ReactNode;
}

/**
 * Tiêu đề chương với vạch đứng đỏ đô bên trái và số La Mã serif tinh giản
 * (không dùng nhãn chữ hoa giãn chữ thừa phía trên).
 */
export function ChapterHeading({ id, 'data-numeral': numeral, children }: ChapterHeadingProps) {
  return (
    <div className="monograph-chapter-heading mt-14 mb-6 border-l-[3px] border-crimson pl-4">
      <h2
        id={id}
        className="font-display scroll-mt-20 text-[1.7rem] font-semibold leading-[1.22] tracking-[-0.01em] text-ink sm:text-[2rem]"
      >
        {numeral && (
          <span aria-hidden="true" className="mr-2.5 font-normal text-crimson">
            {numeral}.
          </span>
        )}
        {children}
      </h2>
    </div>
  );
}
