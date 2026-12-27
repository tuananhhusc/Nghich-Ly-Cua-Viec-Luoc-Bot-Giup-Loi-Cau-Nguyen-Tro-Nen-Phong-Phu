'use client';

import { useEffect, useState } from 'react';
import type { Reference } from '@/lib/content/types';

interface BibliographyProps {
  references: Reference[];
  citedNumbers: number[];
}

const INITIAL_VISIBLE = 12;

export function Bibliography({ references, citedNumbers }: BibliographyProps) {
  const [expanded, setExpanded] = useState(false);
  const citedSet = new Set(citedNumbers);

  useEffect(() => {
    const revealIfRef = (hash: string) => {
      const m = /^#ref-(\d+)$/.exec(hash);
      if (!m) return;
      const n = Number(m[1]);
      if (n > INITIAL_VISIBLE) {
        setExpanded(true);
        requestAnimationFrame(() => {
          document.getElementById(`ref-${n}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      }
    };

    const onHashChange = () => revealIfRef(window.location.hash);
    const onDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.('a[href^="#ref-"]') as HTMLAnchorElement | null;
      if (!target) return;
      const href = target.getAttribute('href') ?? '';
      revealIfRef(href);
    };

    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onDocumentClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onDocumentClick);
    };
  }, []);

  return (
    <section
      id="nguon-trich-dan"
      aria-labelledby="nguon-trich-dan-heading"
      className="mt-16 clear-both border-t border-rule-strong pt-10 scroll-mt-24"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div className="border-l-[3px] border-crimson pl-4">
          <h2
            id="nguon-trich-dan-heading"
            className="font-display text-[1.7rem] font-semibold text-ink sm:text-[2rem]"
          >
            Nguồn trích dẫn
          </h2>
        </div>
        <p className="font-ui text-xs text-ink-2">
          {references.length} tư liệu ({citedNumbers.length} nguồn được dẫn trực tiếp trong bài)
        </p>
      </div>

      <ol className="bib-list font-ui m-0 list-none space-y-2.5 p-0 text-[13px] leading-relaxed text-ink-2">
        {references.map((ref, idx) => {
          const isHidden = !expanded && idx >= INITIAL_VISIBLE;
          const isCited = citedSet.has(ref.n);
          return (
            <li
              key={ref.n}
              id={`ref-${ref.n}`}
              className={`flex items-baseline gap-2.5 py-1 transition-colors ${isHidden ? 'hidden' : 'flex'}`}
            >
              <span className="w-7 shrink-0 text-right font-semibold text-crimson/85 tabular-nums">
                {ref.n}.
              </span>
              <div className="min-w-0 flex-1 break-words">
                {ref.title && <span className="font-medium text-ink">{ref.title}. </span>}
                {ref.url ? (
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bib-link text-ink-2 underline decoration-rule-strong underline-offset-2 transition-colors hover:text-crimson hover:decoration-crimson"
                  >
                    {ref.linkText || ref.url}
                  </a>
                ) : (
                  <span>{ref.linkText}</span>
                )}
                {isCited && (
                  <a
                    href={`#cite-${ref.n}-1`}
                    title={`Quay lại vị trí trích dẫn [${ref.n}] trong bài`}
                    aria-label={`Quay lại vị trí trích dẫn ${ref.n} trong bài`}
                    className="no-print ml-2 inline-block text-[11px] font-medium text-gold no-underline hover:text-crimson"
                  >
                    ↩ trở lại
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {references.length > INITIAL_VISIBLE && (
        <div className="no-print mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="font-ui inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface px-5 py-2 text-xs font-medium text-ink transition-colors hover:border-crimson hover:text-crimson"
          >
            {expanded
              ? `Thu gọn danh sách (chỉ hiện ${INITIAL_VISIBLE} nguồn đầu)`
              : `Hiện toàn bộ ${references.length} nguồn trích dẫn`}
          </button>
        </div>
      )}
    </section>
  );
}
