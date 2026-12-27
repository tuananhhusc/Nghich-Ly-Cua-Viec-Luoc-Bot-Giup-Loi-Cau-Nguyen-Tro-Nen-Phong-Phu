'use client';

import type { KeyboardEvent } from 'react';

interface TabKeyNavOptions {
  count: number;
  currentIndex: number;
  onSelect: (nextIndex: number) => void;
  orientation?: 'horizontal' | 'vertical';
  getTabId: (index: number) => string;
}

/**
 * Hỗ trợ điều hướng bàn phím theo chuẩn WAI-ARIA Tabs (roving tabindex):
 * ←/→ (hoặc ↑/↓), Home, End. Di chuyển tiêu điểm và kích hoạt tab tương ứng.
 */
export function handleTabKeyDown(
  e: KeyboardEvent<HTMLElement>,
  { count, currentIndex, onSelect, orientation = 'horizontal', getTabId }: TabKeyNavOptions,
) {
  let next = currentIndex;
  const prevKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
  const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';

  if (e.key === prevKey || (orientation === 'vertical' && e.key === 'ArrowLeft')) {
    next = (currentIndex - 1 + count) % count;
  } else if (e.key === nextKey || (orientation === 'vertical' && e.key === 'ArrowRight')) {
    next = (currentIndex + 1) % count;
  } else if (e.key === 'Home') {
    next = 0;
  } else if (e.key === 'End') {
    next = count - 1;
  } else {
    return;
  }

  e.preventDefault();
  onSelect(next);
  const el = document.getElementById(getTabId(next));
  el?.focus();
}
