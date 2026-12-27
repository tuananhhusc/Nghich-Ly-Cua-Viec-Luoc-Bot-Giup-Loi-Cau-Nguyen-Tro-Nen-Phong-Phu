import type { MonographStats } from '@/lib/content/types';

interface HeroProps {
  title: string;
  subtitle: string;
  stats: MonographStats;
}

/**
 * Trang mở đầu theo phong cách ấn bản chuyên khảo:
 * - Khối siêu dữ liệu đồng nhất Be Vietnam Pro (font-ui)
 * - Tiêu đề H1 dùng Cormorant Garamond (font-display)
 * - Phụ đề & Đề từ LT 2 song ngữ đồng nhất Lora (font-serif) liền mạch với thân bài
 */
export function Hero({ title, subtitle, stats }: HeroProps) {
  return (
    <header className="folio-reveal mx-auto max-w-[745px]">
      {/* Dòng xuất xứ & chỉ số đọc — đồng nhất font-ui */}
      <div className="font-ui mb-8 border-b border-rule pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-xs text-ink-2">
          <p className="font-medium text-crimson">
            Chuyên khảo Linh đạo Inhã
            <span aria-hidden="true" className="mx-2 text-rule-strong">|</span>
            <span className="font-normal text-ink-2">Ad Majorem Dei Gloriam</span>
          </p>

          <dl className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-2">
            <div>
              <dt className="sr-only">Ước tính đọc</dt>
              <dd>~{stats.readingMinutes} phút đọc</dd>
            </div>
            <span aria-hidden="true" className="text-rule-strong">/</span>
            <div>
              <dt className="sr-only">Số từ</dt>
              <dd>{stats.words.toLocaleString('vi-VN')} từ</dd>
            </div>
            <span aria-hidden="true" className="text-rule-strong">/</span>
            <div>
              <dt className="sr-only">Tài liệu</dt>
              <dd>{stats.references} nguồn</dd>
            </div>
          </dl>
        </div>

        <p className="mt-2 text-[11.5px] text-ink-2/90">
          {stats.chapters} chương, {stats.tables} bảng đối chiếu và {stats.figures} bản vẽ tương tác. Tham chiếu trọng tâm: LT 2, LT 23, LT 75, 76, LT 258, LT 318 và Hiến Pháp [582].
        </p>
      </div>

      {/* Tiêu đề chính Cormorant Garamond */}
      <h1 className="font-display text-balance text-[2.35rem] font-semibold leading-[1.09] tracking-[-0.015em] text-ink sm:text-[3rem] lg:text-[3.35rem]">
        {title}
      </h1>

      {subtitle && (
        <p className="font-serif mt-3.5 max-w-[44ch] text-[1.15rem] italic leading-[1.45] text-ink-2 sm:text-[1.3rem]">
          {subtitle}
        </p>
      )}

      {/* Đường kẻ đôi kiểu bản in Venetian */}
      <div aria-hidden="true" className="mt-6 mb-8 flex w-24 flex-col gap-[3px]">
        <span className="h-[1.5px] w-full bg-crimson" />
        <span className="h-[0.75px] w-16 bg-gold" />
      </div>

      {/* Đề từ (Epigraph) LT 2 song ngữ — đồng nhất Lora cho cả hai dòng */}
      <figure className="mb-11 border-l-2 border-crimson/80 py-1 pl-5">
        <blockquote className="font-serif space-y-2">
          <p lang="es" className="text-[1.05rem] italic leading-[1.6] text-crimson sm:text-[1.12rem]">
            “No el mucho saber harta y satisface al ánima, mas el sentir y gustar de las cosas internamente.”
          </p>
          <p className="text-[0.95rem] leading-relaxed text-ink-2">
            “Không phải sự biết nhiều, nhưng chính sự cảm nếm bề trong mới làm thỏa mãn linh hồn.”
          </p>
        </blockquote>
        <figcaption className="font-ui mt-2.5 text-xs text-ink-2">
          Thánh Inhã thành Loyola, <span className="italic">Linh Thao</span> số 2
        </figcaption>
      </figure>
    </header>
  );
}
