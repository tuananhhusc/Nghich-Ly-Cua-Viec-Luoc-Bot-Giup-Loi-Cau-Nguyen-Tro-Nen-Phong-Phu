'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';

export const READING_SCALES = [
  { key: 'sm', label: 'A−', aria: 'Cỡ chữ nhỏ hơn', value: '0.9' },
  { key: 'md', label: 'A', aria: 'Cỡ chữ tiêu chuẩn', value: '1' },
  { key: 'lg', label: 'A+', aria: 'Cỡ chữ lớn hơn', value: '1.12' },
] as const;

export type ScaleKey = (typeof READING_SCALES)[number]['key'];

interface ReadingToolbarProps {
  shortTitle: string;
  scale: ScaleKey;
  onSelectScale: (next: ScaleKey) => void;
  focusMode: boolean;
  onToggleFocus: () => void;
  onOpenSearch: () => void;
}

const emptySubscribe = () => () => {};
function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function ReadingToolbar({
  shortTitle,
  scale,
  onSelectScale,
  focusMode,
  onToggleFocus,
  onOpenSearch,
}: ReadingToolbarProps) {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === 'dark';

  return (
    <header className="reading-toolbar sticky top-0 z-50 w-full border-b border-rule bg-page/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-[52px] max-w-[1400px] items-center justify-between gap-2 px-3.5 py-1.5 sm:gap-3 sm:px-4">
        {/* Trái: Thập giá SVG nét mảnh đồng bộ + Tên ngắn chuyên khảo */}
        <a
          href="#top"
          className="font-ui flex min-h-9 min-w-0 items-center gap-2 text-xs font-semibold tracking-tight text-crimson transition-opacity hover:opacity-80 md:text-[13px]"
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="shrink-0">
            <path d="M8 2V14M3.5 6.2H12.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
            <circle cx="8" cy="6.2" r="1.2" fill="var(--accent-gold)" />
          </svg>
          <span className="truncate">{shortTitle}</span>
        </a>

        {/* Phải: khoảng cách >= 8px (gap-2), vùng chạm thoải mái trên Mobile */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Nút Tìm kiếm */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Tìm kiếm trong bài viết (Ctrl K)"
            title="Tìm kiếm (Ctrl K)"
            className="font-ui inline-flex h-9 min-w-9 cursor-pointer items-center justify-center gap-2 rounded-md border border-rule bg-surface/80 px-2.5 text-xs text-ink-2 transition-colors hover:border-crimson hover:text-crimson active:opacity-80 sm:h-8"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7.2" cy="7.2" r="4.8" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10.9 10.9L14 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">Tìm kiếm</span>
            <kbd className="font-ui hidden rounded border border-rule bg-card px-1.5 py-0.5 text-[10px] font-medium text-ink-2 md:inline-block">
              Ctrl K
            </kbd>
          </button>

          {/* Nhóm chuyển chế độ Sáng / Tối */}
          <div
            role="group"
            aria-label="Chế độ hiển thị Ban ngày hoặc Kinh Chiều"
            className="inline-flex h-9 items-center rounded-md border border-rule bg-surface/80 p-0.5 sm:h-8"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-pressed={!isDark}
              aria-label="Chế độ Ban ngày (Sáng)"
              title="Ban ngày (Sáng)"
              className={`font-ui inline-flex h-full min-w-8 cursor-pointer items-center justify-center gap-1 rounded px-2 text-[11px] font-medium transition-colors active:opacity-80 ${
                !isDark
                  ? 'bg-card text-crimson shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" />
                <path d="M8 1.8V3.1M8 12.9V14.2M1.8 8H3.1M12.9 8H14.2M3.6 3.6L4.5 4.5M11.5 11.5L12.4 12.4M12.4 3.6L11.5 4.5M4.5 11.5L3.6 12.4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              </svg>
              <span className="hidden md:inline">Ban ngày</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-pressed={isDark}
              aria-label="Chế độ Kinh Chiều (Tối)"
              title="Kinh Chiều (Tối)"
              className={`font-ui inline-flex h-full min-w-8 cursor-pointer items-center justify-center gap-1 rounded px-2 text-[11px] font-medium transition-colors active:opacity-80 ${
                isDark
                  ? 'bg-card text-crimson shadow-xs'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M13 9.5A5.3 5.3 0 0 1 6.5 3a5.3 5.3 0 1 0 6.5 6.5Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
              </svg>
              <span className="hidden md:inline">Kinh Chiều</span>
            </button>
          </div>

          {/* Cỡ chữ (Desktop / Tablet; trên Mobile tích hợp thêm trong drawer Mục lục) */}
          <div
            role="radiogroup"
            aria-label="Điều chỉnh cỡ chữ bài đọc"
            className="hidden h-8 items-center rounded-md border border-rule bg-surface/80 p-0.5 sm:inline-flex"
          >
            <span aria-hidden="true" className="font-ui px-1.5 text-[11px] font-semibold text-ink-2">
              T
            </span>
            {READING_SCALES.map((item) => {
              const active = scale === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  aria-label={item.aria}
                  onClick={() => onSelectScale(item.key)}
                  className={`font-ui h-full cursor-pointer rounded px-2 text-[11px] font-medium transition-colors active:opacity-80 ${
                    active
                      ? 'bg-card text-crimson shadow-xs'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Chế độ tập trung (Desktop lg+ — ẩn trên màn hình nhỏ nơi không có sidebar trái) */}
          <button
            type="button"
            onClick={onToggleFocus}
            aria-pressed={focusMode}
            aria-label={focusMode ? 'Thoát chế độ tập trung (hiện mục lục)' : 'Bật chế độ tập trung (ẩn mục lục)'}
            title={focusMode ? 'Hiện mục lục' : 'Chế độ tập trung'}
            className={`hidden h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors active:opacity-80 lg:inline-flex ${
              focusMode
                ? 'border-crimson bg-[var(--tint-crimson)] text-crimson'
                : 'border-rule bg-surface/80 text-ink-2 hover:border-crimson hover:text-crimson'
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {focusMode ? (
                <path d="M6 2.5V6H2.5M10 13.5V10H13.5M10 6H13.5V2.5M6 10H2.5V13.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M2.5 6V2.5H6M13.5 10V13.5H10M10 2.5H13.5V6M6 13.5H2.5V10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
              )}
            </svg>
          </button>

          {/* In / Xuất PDF */}
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="In bài hoặc xuất PDF"
            title="In bài viết / Xuất PDF"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-rule bg-surface/80 text-ink-2 transition-colors hover:border-crimson hover:text-crimson active:opacity-80 sm:h-8 sm:w-8"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 5.5V2.5H11.5V5.5M4.5 11H3A1.5 1.5 0 0 1 1.5 9.5V7A1.5 1.5 0 0 1 3 5.5H13A1.5 1.5 0 0 1 14.5 7V9.5A1.5 1.5 0 0 1 13 11H11.5M4.5 9.5H11.5V13.5H4.5V9.5Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
