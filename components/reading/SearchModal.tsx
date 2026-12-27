'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { SearchItem } from '@/lib/content/search-index';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  items: SearchItem[];
}

function foldVi(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function makePreview(snippet: string, query: string): string {
  if (!query.trim()) return snippet.length > 150 ? `${snippet.slice(0, 148)}…` : snippet;
  const idx = foldVi(snippet).indexOf(foldVi(query.trim()));
  if (idx === -1) return snippet.length > 150 ? `${snippet.slice(0, 148)}…` : snippet;
  const start = Math.max(0, idx - 48);
  const end = Math.min(snippet.length, idx + query.length + 95);
  return `${start > 0 ? '…' : ''}${snippet.slice(start, end)}${end < snippet.length ? '…' : ''}`;
}

export function SearchModal({ open, onClose, items }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const listId = useId();

  const results = useMemo(() => {
    const q = foldVi(query.trim());
    if (!q) {
      return items.filter((it) => it.kind === 'section' || it.kind === 'glossary').slice(0, 14);
    }
    return items
      .filter((it) => foldVi(it.title).includes(q) || foldVi(it.snippet).includes(q))
      .slice(0, 24);
  }, [items, query]);

  const safeIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : -1;

  // Khóa focus trong modal (focus trap) và khôi phục tiêu điểm khi đóng
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (item: SearchItem) => {
    onClose();
    if (item.targetId.startsWith('ref-')) {
      window.history.pushState(null, '', `#${item.targetId}`);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      return;
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(item.targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('search-flash');
        window.setTimeout(() => el.classList.remove('search-flash'), 1600);
      }
    });
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && safeIndex >= 0) {
      e.preventDefault();
      jumpTo(results[safeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm trong bài chuyên khảo"
      className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-black/50 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-rule-strong bg-card shadow-2xl"
      >
        {/* Thanh nhập tìm kiếm có focus ring rõ ràng */}
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3 focus-within:bg-surface/40 focus-within:ring-2 focus-within:ring-inset focus-within:ring-crimson/60">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-ink-2" aria-hidden="true">
            <circle cx="7.2" cy="7.2" r="5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M11 11L14.2 14.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={safeIndex >= 0 ? `${listId}-opt-${safeIndex}` : undefined}
            aria-label="Từ khóa tìm kiếm trong chuyên khảo"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Tìm chương, trích dẫn Linh Thao (vd. LT 2, Borja, discreta caritas, acedia)…"
            className="font-ui w-full bg-transparent text-sm text-ink placeholder:text-ink-2/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại tìm kiếm"
            className="font-ui inline-flex min-h-8 min-w-10 shrink-0 cursor-pointer items-center justify-center rounded border border-rule bg-surface px-2 text-[11px] font-semibold text-ink-2 transition-colors hover:border-crimson hover:text-crimson active:opacity-80"
          >
            ESC
          </button>
        </div>

        {/* Danh sách kết quả */}
        <div
          id={listId}
          role="listbox"
          aria-label="Kết quả tìm kiếm"
          className="max-h-[60vh] overflow-y-auto divide-y divide-rule/70"
        >
          {results.length === 0 ? (
            <p className="font-ui px-5 py-8 text-center text-xs text-ink-2">
              Không tìm thấy kết quả phù hợp với “{query}”.
            </p>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  id={`${listId}-opt-${idx}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => jumpTo(item)}
                  className={`font-ui block w-full cursor-pointer px-4 py-3 text-left transition-colors active:opacity-85 ${
                    isSelected ? 'bg-[var(--tint-crimson)]' : 'hover:bg-surface/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-semibold ${isSelected ? 'text-crimson' : 'text-ink'}`}>
                      {item.title}
                    </span>
                    <span className="shrink-0 rounded border border-rule bg-surface px-2 py-0.5 text-[10.5px] font-medium text-crimson">
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-2">
                    {makePreview(item.snippet, query)}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Thanh trạng thái có aria-live cho trình đọc màn hình */}
        <div className="font-ui flex flex-wrap items-center justify-between gap-2 border-t border-rule bg-surface/60 px-4 py-2 text-[11px] text-ink-2">
          <span aria-live="polite">{results.length} kết quả phù hợp</span>
          <span>Dùng phím ↑ ↓ và Enter để di chuyển nhanh</span>
        </div>
      </div>
    </div>
  );
}
