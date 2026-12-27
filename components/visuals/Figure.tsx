import type { ReactNode } from 'react';

interface FigureProps {
  number: number;
  caption: string;
  wide?: boolean;
  children: ReactNode;
}

/**
 * Khung bản vẽ học thuật (Scholarly Plate): chỉ dùng hai đường kẻ ngang trên/dưới
 * và nền giấy ấm dịu, tránh cảm giác hộp thẻ SaaS bo tròn đổ bóng.
 */
export function Figure({ number, caption, wide = true, children }: FigureProps) {
  return (
    <figure className={`monograph-figure ${wide ? 'monograph-figure-wide' : ''}`}>
      <div className="border-y border-rule-strong bg-surface/35">
        {children}
      </div>
      <figcaption className="font-ui mt-3 text-xs leading-relaxed text-ink-2">
        <span className="font-semibold text-crimson">Hình {number}.</span>{' '}
        <span className="italic">{caption}</span>
      </figcaption>
    </figure>
  );
}
