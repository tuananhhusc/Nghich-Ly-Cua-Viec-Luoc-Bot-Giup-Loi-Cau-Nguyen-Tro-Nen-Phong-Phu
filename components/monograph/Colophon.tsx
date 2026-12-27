export function Colophon() {
  return (
    <footer className="mx-auto mt-16 max-w-[745px] pt-4 pb-24 text-center lg:pb-16">
      {/* Đường kẻ mảnh kiểu bản in cổ hai bên khẩu hiệu A.M.D.G. */}
      <div className="mb-5 flex items-center justify-center gap-4 select-none">
        <span aria-hidden="true" className="h-px w-20 bg-rule-strong sm:w-28" />
        <p className="font-display inline-flex items-center gap-2 text-lg font-semibold tracking-[0.14em] text-gold">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2V14M3.5 6.2H12.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          </svg>
          <span>A.M.D.G.</span>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2V14M3.5 6.2H12.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
          </svg>
        </p>
        <span aria-hidden="true" className="h-px w-20 bg-rule-strong sm:w-28" />
      </div>

      <p className="font-serif text-[13px] italic text-ink-2">
        Ad Majorem Dei Gloriam, Cho Vinh Danh Thiên Chúa Hơn
      </p>
      <p className="font-ui mx-auto mt-2 max-w-md text-[11px] leading-relaxed text-ink-2/80">
        Ấn bản chuyên khảo kỹ thuật số, trình bày toàn văn từ tư liệu nghiên cứu gốc.
      </p>
    </footer>
  );
}
