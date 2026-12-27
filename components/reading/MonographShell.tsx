'use client';

import { useEffect, useState, type ReactNode } from 'react';
import type { TocItem } from '@/lib/content/types';
import type { SearchItem } from '@/lib/content/search-index';
import { useActiveToc } from '@/lib/use-active-toc';
import { ReadingProgress } from './ReadingProgress';
import { READING_SCALES, ReadingToolbar, type ScaleKey } from './ReadingToolbar';
import { TableOfContents } from './TableOfContents';
import { MobileTocDrawer } from './MobileTocDrawer';
import { BackToTopRing } from './BackToTopRing';
import { SearchModal } from './SearchModal';

interface MonographShellProps {
  toc: TocItem[];
  shortTitle: string;
  searchItems: SearchItem[];
  children: ReactNode;
}

const SCALE_STORAGE_KEY = 'magis-reading-scale';

export function MonographShell({
  toc,
  shortTitle,
  searchItems,
  children,
}: MonographShellProps) {
  const activeId = useActiveToc(toc);
  const [scale, setScale] = useState<ScaleKey>('md');
  const [focusMode, setFocusMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Khôi phục cỡ chữ đã lưu từ localStorage sau hydrate
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SCALE_STORAGE_KEY) as ScaleKey | null;
      const found = READING_SCALES.find((s) => s.key === saved);
      if (found) {
        document.documentElement.style.setProperty('--reading-scale', found.value);
        queueMicrotask(() => setScale(found.key));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const selectScale = (next: ScaleKey) => {
    const found = READING_SCALES.find((s) => s.key === next);
    if (!found) return;
    setScale(next);
    document.documentElement.style.setProperty('--reading-scale', found.value);
    try {
      window.localStorage.setItem(SCALE_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  // Phím tắt Ctrl+K / Cmd+K để mở Tìm kiếm
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <ReadingProgress />
      <ReadingToolbar
        shortTitle={shortTitle}
        scale={scale}
        onSelectScale={selectScale}
        focusMode={focusMode}
        onToggleFocus={() => setFocusMode((v) => !v)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="relative mx-auto max-w-[1440px]">
        {!focusMode && <TableOfContents toc={toc} activeId={activeId} />}

        <main
          id="main-content"
          className={`transition-all duration-300 ${
            focusMode ? 'mx-auto max-w-4xl' : 'lg:ml-72 xl:ml-[336px]'
          }`}
        >
          <div className="px-4 py-8 sm:px-8 md:px-12 md:py-11 lg:px-16 lg:py-13">
            {children}
          </div>
        </main>
      </div>

      {/* Nút nổi Mục lục ở góc dưới-trái trên Mobile / Tablet (< lg) — chuẩn vùng chạm >= 44px & safe-area */}
      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        aria-label="Mở mục lục bài viết"
        aria-expanded={drawerOpen}
        className="no-print font-ui fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-5 z-40 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-crimson px-4 py-2.5 text-xs font-semibold text-page shadow-xl transition-opacity hover:opacity-95 active:opacity-85 lg:hidden"
      >
        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
          <path d="M2 3.75H13M2 7.5H10.5M2 11.25H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>Mục lục</span>
      </button>

      {/* Nút vòng tròn tiến độ đọc + Lên đầu trang ở góc dưới-phải */}
      <BackToTopRing />

      <MobileTocDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        toc={toc}
        activeId={activeId}
        scale={scale}
        onSelectScale={selectScale}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        items={searchItems}
      />
    </>
  );
}
