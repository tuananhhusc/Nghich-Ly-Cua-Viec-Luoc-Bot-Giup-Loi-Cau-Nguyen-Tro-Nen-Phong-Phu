import { Fragment, type ReactNode } from 'react';
import { jsx, jsxs } from 'react/jsx-runtime';
import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime';
import type { Root as HastRoot } from 'hast';
import type { Reference } from './types';

import { ChapterHeading } from '@/components/monograph/ChapterHeading';
import { ChapterDivider } from '@/components/monograph/ChapterDivider';
import { BookTable } from '@/components/monograph/BookTable';
import { PracticeSteps } from '@/components/monograph/PracticeSteps';
import { PullQuote } from '@/components/monograph/PullQuote';
import { Citation } from '@/components/monograph/Citation';
import { GlossTerm } from '@/components/marginalia/GlossTerm';
import { Sidenote } from '@/components/marginalia/Sidenote';
import { GraceSubtractionDiagram } from '@/components/visuals/GraceSubtractionDiagram';
import { IgnatianFunnelTimeline } from '@/components/visuals/IgnatianFunnelTimeline';
import { DiscernmentCompass } from '@/components/visuals/DiscernmentCompass';

interface CustomProps {
  children?: ReactNode;
  [key: string]: unknown;
}

function getStr(props: CustomProps, hyphenKey: string, camelKey: string): string {
  const v = props[hyphenKey] ?? props[camelKey];
  return typeof v === 'string' ? v : '';
}

export function renderMonographTree(tree: HastRoot, references: Reference[]): ReactNode {
  const refMap = new Map<number, Reference>(references.map((r) => [r.n, r]));

  const customComponents: Record<string, React.ComponentType<CustomProps>> = {
    h2: (props) => (
      <ChapterHeading
        id={typeof props.id === 'string' ? props.id : undefined}
        data-numeral={getStr(props, 'data-numeral', 'dataNumeral')}
      >
        {props.children}
      </ChapterHeading>
    ),
    table: (props) => (
      <BookTable data-caption={getStr(props, 'data-caption', 'dataCaption')}>
        {props.children}
      </BookTable>
    ),
    blockquote: (props) => (
      <blockquote className="my-6 border-l-2 border-crimson bg-surface/45 py-3 pr-4 pl-5 font-serif text-[1.05rem] italic leading-relaxed text-ink">
        {props.children}
      </blockquote>
    ),
    'm-divider': () => <ChapterDivider />,
    'm-steps': (props) => <PracticeSteps>{props.children}</PracticeSteps>,
    'm-pullquote': (props) => (
      <PullQuote data-quote={getStr(props, 'data-quote', 'dataQuote')} />
    ),
    'm-cite': (props) => {
      const n = Number(getStr(props, 'data-n', 'dataN'));
      const citeId = getStr(props, 'data-id', 'dataId') || undefined;
      return <Citation n={n} citeId={citeId} reference={refMap.get(n)} />;
    },
    'm-gloss': (props) => {
      const termId = getStr(props, 'data-term', 'dataTerm');
      return <GlossTerm termId={termId}>{props.children}</GlossTerm>;
    },
    'm-sidenote': (props) => {
      const termId = getStr(props, 'data-term', 'dataTerm');
      return <Sidenote termId={termId} />;
    },
    'm-figure': (props) => {
      const slot = getStr(props, 'data-slot', 'dataSlot');
      if (slot === 'image1') return <GraceSubtractionDiagram />;
      if (slot === 'image2') return <IgnatianFunnelTimeline />;
      if (slot === 'image3') return <DiscernmentCompass />;
      return null;
    },
  };

  return toJsxRuntime(tree, {
    Fragment,
    jsx,
    jsxs,
    components: customComponents as unknown as Partial<Components>,
  });
}
