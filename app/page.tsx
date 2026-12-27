import { loadMonograph } from '@/lib/content/load-monograph';
import { buildSearchIndex } from '@/lib/content/search-index';
import { renderMonographTree } from '@/lib/content/render';
import { MonographShell } from '@/components/reading/MonographShell';
import { Hero } from '@/components/monograph/Hero';
import { Bibliography } from '@/components/monograph/Bibliography';
import { Colophon } from '@/components/monograph/Colophon';

export const dynamic = 'force-static';

export default async function MonographPage() {
  const monograph = await loadMonograph();
  const searchItems = buildSearchIndex(monograph.tree, monograph.toc, monograph.references);
  const content = renderMonographTree(monograph.tree, monograph.references);
  const citedNumbers = Array.from(new Set(monograph.citations.map((c) => c.n))).sort((a, b) => a - b);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: monograph.subtitle ? `${monograph.title}: ${monograph.subtitle}` : monograph.title,
    description: monograph.description,
    inLanguage: 'vi',
    wordCount: monograph.stats.words,
    about: [
      'Linh đạo I-nhã',
      'Magis',
      'Linh Thao',
      'Discreta caritas',
      'Phân định thần loại',
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <MonographShell
        toc={monograph.toc}
        shortTitle={monograph.title}
        searchItems={searchItems}
      >
        <Hero
          title={monograph.title}
          subtitle={monograph.subtitle}
          stats={monograph.stats}
        />

        <article className="prose-monograph mx-auto w-full max-w-[745px] min-w-0">
          {content}
          <Bibliography
            references={monograph.references}
            citedNumbers={citedNumbers}
          />
        </article>

        <Colophon />
      </MonographShell>
    </>
  );
}
