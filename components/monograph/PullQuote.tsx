import { PULL_QUOTES } from '@/lib/pull-quotes';

interface PullQuoteProps {
  'data-quote'?: string;
}

/**
 * Trích dẫn nổi tiết chế: vạch đứng đỏ đô mảnh, nền giấy ấm rất nhẹ,
 * không dùng dấu ngoặc kép watermark rườm rà.
 */
export function PullQuote({ 'data-quote': quoteId }: PullQuoteProps) {
  const quote = PULL_QUOTES.find((q) => q.id === quoteId);
  if (!quote) return null;

  return (
    <aside
      aria-hidden="true"
      className="monograph-pullquote my-8 border-l-2 border-crimson bg-surface/45 py-4 pr-5 pl-5 sm:pl-6"
    >
      <p className="font-serif text-[1.08rem] italic leading-[1.68] text-ink sm:text-[1.15rem]">
        “{quote.text}”
      </p>
      {quote.original && (
        <p lang="es" className="font-serif mt-2 text-[0.95rem] italic leading-relaxed text-crimson/90">
          {quote.original}
        </p>
      )}
      <p className="font-ui mt-2.5 text-xs text-ink-2">
        {quote.source}
      </p>
    </aside>
  );
}
