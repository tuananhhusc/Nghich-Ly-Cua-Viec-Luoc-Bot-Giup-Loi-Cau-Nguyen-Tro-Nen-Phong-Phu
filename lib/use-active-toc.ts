'use client';

import { useEffect, useState } from 'react';
import type { TocItem } from '@/lib/content/types';

/**
 * Scroll-spy ổn định cho bài đọc dài: luôn chọn mục cuối cùng có đầu phần tử đi qua
 * ngưỡng 140px tính từ đỉnh viewport (và chọn mục cuối khi chạm đáy trang).
 */
export function useActiveToc(toc: TocItem[]): string {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? 'dan-nhap');

  useEffect(() => {
    if (toc.length === 0) return;
    let raf = 0;

    const compute = () => {
      raf = 0;
      const doc = document.documentElement;
      if (window.scrollY < 180) {
        setActiveId(toc[0].id);
        return;
      }
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        setActiveId(toc[toc.length - 1].id);
        return;
      }

      const threshold = 148;
      let current = toc[0].id;
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [toc]);

  return activeId;
}
