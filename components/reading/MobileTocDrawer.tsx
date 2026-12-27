'use client';

import { useEffect, useRef } from 'react';
import type { TocItem } from '@/lib/content/types';
import { READING_SCALES, type ScaleKey } from './ReadingToolbar';

interface MobileTocDrawerProps {
  open: boolean;
  onClose: () => void;
  toc: TocItem[];
  activeId: string;
  scale: ScaleKey;
  onSelectScale: (next: ScaleKey) => void;
}

export function MobileTocDrawer({
  open,
  onClose,
  toc,
  activeId,
  scale,
  onSelectScale,
}: MobileTocDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Mục lục bài viết"
      className="fixed inset-0 m-0 h-full max-h-none w-80 max-w-[85vw] border-r border-rule bg-page p-0 text-ink shadow-2xl backdrop:bg-black/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rule px-5 py-4">
          <div>
            <h2 className="font-ui text-sm font-semibold text-ink">
              Mục lục
            </h2>
            <p className="font-ui mt-0.5 text-[11px] text-ink-2">
              Magis Trong Linh Đạo Inhã
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng mục lục"
            className="font-ui flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-rule text-sm text-ink-2 transition-colors hover:border-crimson hover:text-crimson active:opacity-80"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3.5 py-4" aria-label="Điều hướng chương">
          <ul className="m-0 list-none space-y-1 p-0">
            {toc.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={onClose}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-ui flex min-h-[44px] items-center gap-2.5 border-l-2 py-2 pr-3 pl-3 text-[13px] leading-snug transition-colors active:opacity-80 ${
                      isActive
                        ? 'border-crimson bg-[var(--tint-crimson)] font-semibold text-crimson'
                        : 'border-transparent text-ink-2 hover:bg-surface/70 hover:text-ink'
                    }`}
                  >
                    {item.numeral && (
                      <span className="font-ui shrink-0 text-[12.5px] font-semibold text-gold">
                        {item.numeral}.
                      </span>
                    )}
                    <span>{item.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Tùy chỉnh cỡ chữ cho người đọc trên điện thoại */}
        <div className="border-t border-rule px-5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-ui text-xs text-ink-2">Cỡ chữ bài đọc</span>
            <div
              role="radiogroup"
              aria-label="Điều chỉnh cỡ chữ bài đọc trên di động"
              className="inline-flex items-center gap-1 rounded-md border border-rule bg-surface p-0.5"
            >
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
                    className={`font-ui flex h-9 min-w-9 cursor-pointer items-center justify-center rounded px-2.5 text-xs font-medium transition-colors active:opacity-80 ${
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
          </div>
          <p className="font-ui mt-3 text-center text-[11px] italic text-ink-2">
            Ad Majorem Dei Gloriam
          </p>
        </div>
      </div>
    </dialog>
  );
}
