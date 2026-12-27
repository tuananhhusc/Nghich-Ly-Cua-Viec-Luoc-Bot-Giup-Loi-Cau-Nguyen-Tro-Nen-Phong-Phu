import type { Reference } from '@/lib/content/types';

interface CitationProps {
  n: number;
  citeId?: string;
  reference?: Reference;
}

export function Citation({ n, citeId, reference }: CitationProps) {
  const label = reference
    ? reference.title
      ? `[${n}] ${reference.title}`
      : `[${n}] ${reference.url}`
    : `Nguồn trích dẫn số ${n}`;

  return (
    <sup className="cite-sup">
      <a
        id={citeId}
        href={`#ref-${n}`}
        title={label}
        aria-label={`Xem nguồn trích dẫn ${n}${reference?.title ? `: ${reference.title}` : ''}`}
        className="cite-link"
      >
        [{n}]
      </a>
    </sup>
  );
}
