'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { GLOSSARY_BY_ID } from '@/lib/glossary';

interface GlossTermProps {
  termId: string;
  children?: ReactNode;
}

interface Coords {
  top: number;
  left: number;
  placement: 'above' | 'below';
}

export function GlossTerm({ termId, children }: GlossTermProps) {
  const entry = GLOSSARY_BY_ID[termId];
  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | null>(null);

  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<Coords>({ top: 0, left: 0, placement: 'below' });

  const computeCoords = () => {
    const btn = triggerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const width = Math.min(320, window.innerWidth - 24);
    const spaceBelow = window.innerHeight - rect.bottom;
    const placement: 'above' | 'below' = spaceBelow < 190 && rect.top > 200 ? 'above' : 'below';
    const rawLeft = rect.left + rect.width / 2 - width / 2;
    const left = Math.max(12, Math.min(rawLeft, window.innerWidth - width - 12));
    const top = placement === 'below' ? rect.bottom + 8 : rect.top - 8;
    setCoords({ top, left, placement });
  };

  const clearHoverTimer = () => {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  const openPopover = (asPinned: boolean) => {
    clearHoverTimer();
    computeCoords();
    setOpen(true);
    if (asPinned) setPinned(true);
  };

  const closePopover = () => {
    clearHoverTimer();
    setOpen(false);
    setPinned(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopover();
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      closePopover();
    };
    const onScroll = () => computeCoords();
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!entry) return <>{children}</>;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="gloss-trigger"
        aria-expanded={open}
        aria-controls={open ? popoverId : undefined}
        onClick={() => {
          if (open && pinned) closePopover();
          else openPopover(true);
        }}
        onMouseEnter={() => {
          if (pinned) return;
          hoverTimer.current = window.setTimeout(() => openPopover(false), 160);
        }}
        onMouseLeave={() => {
          clearHoverTimer();
          if (!pinned) setOpen(false);
        }}
      >
        {children}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role={pinned ? 'dialog' : 'tooltip'}
            aria-label={`Chú giải: ${entry.label}`}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              width: 'min(320px, calc(100vw - 24px))',
              transform: coords.placement === 'above' ? 'translateY(-100%)' : undefined,
              zIndex: 60,
            }}
            className="gloss-popover rounded-md border border-rule-strong bg-card p-3.5 text-left shadow-lg"
            onMouseEnter={clearHoverTimer}
            onMouseLeave={() => {
              if (!pinned) closePopover();
            }}
          >
            <div className="flex items-start justify-between gap-2 border-b border-rule pb-2">
              <div>
                <p className="font-ui text-xs font-semibold tracking-wide text-crimson">
                  {entry.label}
                </p>
                <p className="font-ui text-[11px] italic text-ink-2">{entry.kicker}</p>
              </div>
              {pinned && (
                <button
                  type="button"
                  onClick={closePopover}
                  aria-label="Đóng chú giải"
                  className="font-ui rounded p-0.5 text-xs text-ink-2 hover:bg-surface hover:text-crimson"
                >
                  ✕
                </button>
              )}
            </div>
            <p className="font-ui mt-2 text-xs leading-relaxed text-ink">
              {entry.note}
            </p>
            <div className="font-ui mt-2.5 flex items-center justify-between text-[11px] text-ink-2">
              <span>Tham chiếu nguồn:</span>
              <span className="flex gap-1.5">
                {entry.cite.map((n) => (
                  <a
                    key={n}
                    href={`#ref-${n}`}
                    onClick={closePopover}
                    className="font-semibold text-crimson hover:underline"
                  >
                    [{n}]
                  </a>
                ))}
              </span>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
