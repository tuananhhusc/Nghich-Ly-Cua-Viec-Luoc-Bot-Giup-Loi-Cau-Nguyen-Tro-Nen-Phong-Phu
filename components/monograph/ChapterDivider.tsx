export function ChapterDivider() {
  return (
    <div
      className="my-12 flex items-center justify-center gap-4 text-gold select-none sm:my-14"
      role="separator"
      aria-hidden="true"
    >
      <span className="h-px w-20 bg-rule-strong sm:w-28" />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
        <path d="M8 1.5V14.5M3 6.2H13" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
        <circle cx="8" cy="6.2" r="1.25" fill="currentColor" />
      </svg>
      <span className="h-px w-20 bg-rule-strong sm:w-28" />
    </div>
  );
}
