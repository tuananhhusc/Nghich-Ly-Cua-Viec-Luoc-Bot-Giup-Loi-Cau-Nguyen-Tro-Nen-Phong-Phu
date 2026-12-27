'use client';

import type { TocItem } from '@/lib/content/types';

interface TableOfContentsProps {
  toc: TocItem[];
  activeId: string;
}

/**
 * Thanh Mục lục cố định bên trái (bố cục 2 cột từ breakpoint lg),
 * tiết chế nhãn thừa — chỉ một tiêu đề serif "Mục lục" thanh nhã.
 */
export function TableOfContents({ toc, activeId }: TableOfContentsProps) {
  return (
    <aside
      aria-label="Mục lục bài viết"
      className="toc-rail toc-scroll no-print hidden lg:block fixed top-[68px] left-[max(1rem,calc((100vw-1440px)/2))] h-[calc(100vh-5.25rem)] w-64 overflow-y-auto py-5 pr-4 xl:w-[304px]"
    >
      <nav aria-label="Điều hướng các chương">
        <h2 className="font-ui mb-3.5 border-b border-rule pb-2 text-xs font-semibold tracking-wide text-ink">
          Mục lục
        </h2>

        <ul className="m-0 list-none space-y-1 p-0">
          {toc.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-ui flex items-baseline gap-2 border-l-2 py-2 pr-2.5 pl-3 text-[12.5px] leading-snug transition-colors ${
                    isActive
                      ? 'border-crimson bg-[var(--tint-crimson)] font-semibold text-crimson'
                      : 'border-transparent text-ink-2 hover:border-rule-strong hover:text-ink'
                  }`}
                >
                  {item.numeral && (
                    <span className="font-ui shrink-0 text-[12px] font-semibold text-gold">
                      {item.numeral}.
                    </span>
                  )}
                  <span className="line-clamp-2">{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-6 border-t border-rule pt-4">
        <p className="font-ui text-[11.5px] leading-relaxed text-ink-2">
          Nhấn vào các thuật ngữ có gạch chấm vàng đồng trong bài để xem chú giải Linh Thao.
        </p>
      </div>
    </aside>
  );
}
