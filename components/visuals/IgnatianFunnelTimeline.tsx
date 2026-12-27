'use client';

import { useId, useState } from 'react';
import { FUNNEL_TIERS, TIMELINE_MILESTONES, type TimelineMilestone } from '@/lib/visual-data/funnel-timeline';
import { handleTabKeyDown } from '@/components/ui/Tabs';
import { Figure } from './Figure';

const FUNNEL_WIDTHS = ['100%', '87%', '74%', '61%', '49%'] as const;

const CATEGORY_STYLES: Record<
  TimelineMilestone['category'],
  { dot: string; border: string; badge: string; text: string }
> = {
  warning: {
    dot: 'bg-excess border-excess',
    border: 'border-l-excess',
    badge: 'bg-[var(--tint-excess)] text-excess border-excess/30',
    text: 'text-excess',
  },
  moderation: {
    dot: 'bg-peace border-peace',
    border: 'border-l-peace',
    badge: 'bg-[var(--tint-peace)] text-peace border-peace/30',
    text: 'text-peace',
  },
  caritas: {
    dot: 'bg-crimson border-crimson',
    border: 'border-l-crimson',
    badge: 'bg-[var(--tint-crimson)] text-crimson border-crimson/30',
    text: 'text-crimson',
  },
};

export function IgnatianFunnelTimeline() {
  // Mặc định chọn Tầng 5 (index 4) và mốc 1548 — Công tước Francisco de Borja (index 3)
  const [tierIdx, setTierIdx] = useState(4);
  const [milestoneIdx, setMilestoneIdx] = useState(3);
  const uid = useId();

  const getTierTabId = (i: number) => `${uid}-funnel-tab-${i}`;
  const getTierPanelId = (i: number) => `${uid}-funnel-panel-${i}`;
  const getTimeTabId = (i: number) => `${uid}-time-tab-${i}`;
  const getTimePanelId = (i: number) => `${uid}-time-panel-${i}`;

  return (
    <Figure
      number={2}
      caption="Tiến trình giản lược 5 tầng trong sách Linh Thao và dòng thời gian lịch sử giáo huấn về sự điều độ của Thánh Inhã (1522 đến 1550s)."
    >
      <div className="px-4 py-5 sm:px-6 sm:py-6">
        {/* Tiêu đề chính */}
        <div className="border-b border-rule pb-3.5">
          <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
            Tiến trình giản lược trong sách Linh Thao và các mốc giáo huấn điều độ của Thánh Inhã
          </h3>
        </div>

        {/* ==================== TẦNG 1: PHỄU GIẢN LƯỢC 5 TẦNG ==================== */}
        <div className="mt-5">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-ui text-[13px] font-semibold text-ink">
              Phễu giản lược năm tầng: từ hoạt động lý trí đến ánh nhìn đơn sơ
            </p>
            <p className="no-print font-ui text-xs text-ink-2">
              Nhấn từng tầng hoặc dùng phím mũi tên
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-[118px_minmax(0,1fr)]">
            {/* Trục đứng bên trái (Desktop / Tablet) */}
            <div className="hidden flex-col items-center justify-between py-2 text-center sm:flex" aria-hidden="true">
              <div>
                <p className="font-ui text-[11px] font-semibold text-ink">Biết nhiều</p>
                <p className="font-ui text-[10px] text-ink-2">Lý trí &amp; suy luận</p>
              </div>
              <div className="my-2 flex flex-1 flex-col items-center">
                <span className="w-px flex-1 bg-gradient-to-b from-rule-strong via-gold to-crimson" />
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none" className="text-crimson">
                  <path d="M1 1L5 6.5L9 1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <p className="font-ui text-[11px] font-semibold text-crimson">Cảm nếm sâu</p>
                <p className="font-ui text-[10px] text-ink-2">Đơn sơ tối đa</p>
              </div>
            </div>

            {/* 5 tầng hình thang tương tác */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Phễu giản lược 5 tầng trong sách Linh Thao"
              className="flex flex-col items-center gap-2"
            >
              {FUNNEL_TIERS.map((tier, idx) => {
                const selected = idx === tierIdx;
                return (
                  <button
                    key={tier.level}
                    id={getTierTabId(idx)}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={getTierPanelId(idx)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTierIdx(idx)}
                    onKeyDown={(e) =>
                      handleTabKeyDown(e, {
                        count: FUNNEL_TIERS.length,
                        currentIndex: idx,
                        onSelect: setTierIdx,
                        orientation: 'vertical',
                        getTabId: getTierTabId,
                      })
                    }
                    style={{
                      width: FUNNEL_WIDTHS[idx],
                      minWidth: 'min(100%, 248px)',
                      backgroundColor: `var(--funnel-${tier.level})`,
                      color: `var(--funnel-${tier.level}-ink)`,
                      clipPath: 'polygon(0% 0%, 100% 0%, 96.5% 100%, 3.5% 100%)',
                    }}
                    className={`font-ui relative cursor-pointer px-5 py-2.5 text-center transition-opacity duration-150 active:opacity-85 ${
                      selected
                        ? 'shadow-md ring-2 ring-gold ring-offset-2 ring-offset-card'
                        : 'opacity-90 hover:opacity-100'
                    }`}
                  >
                    <span className="block text-xs font-semibold leading-snug sm:text-[13px]">
                      {tier.level}. {tier.title}
                    </span>
                    <span className="block text-[10.5px] opacity-85">{tier.ref}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thẻ chi tiết tầng đang chọn */}
          <div className="mt-4">
            {FUNNEL_TIERS.map((tier, idx) => {
              const selected = idx === tierIdx;
              return (
                <div
                  key={tier.level}
                  id={getTierPanelId(idx)}
                  role="tabpanel"
                  aria-labelledby={getTierTabId(idx)}
                  hidden={!selected}
                  className={`border border-rule bg-card/85 p-4 ${!selected ? 'print-show-all mt-3' : ''}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2.5">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-ui text-xs font-semibold text-crimson">
                        Tầng {tier.level} / 5
                      </span>
                      <h4 className="font-ui text-sm font-semibold text-ink">{tier.title}</h4>
                    </div>
                    <span className="font-ui text-xs font-medium text-ink-2">
                      {tier.ref}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 divide-y divide-rule md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="pb-3 md:pr-4 md:pb-0">
                      <p className="font-ui text-xs font-semibold text-ink-2">
                        Điều được lược bớt
                      </p>
                      <p className="font-ui mt-1.5 text-xs leading-relaxed text-ink">
                        {tier.subtracted}
                      </p>
                    </div>
                    <div className="pt-3 md:pt-0 md:pl-4">
                      <p className="font-ui text-xs font-semibold text-crimson">
                        Chiều sâu đạt được
                      </p>
                      <p className="font-ui mt-1.5 text-xs leading-relaxed text-ink">
                        {tier.depthGained}
                      </p>
                    </div>
                  </div>

                  <blockquote className="mt-3.5 border-l-2 border-crimson bg-surface/50 py-2 pr-3 pl-3.5">
                    <p className="font-serif text-[13.5px] italic leading-relaxed text-ink">
                      {tier.quote}
                    </p>
                    <footer className="font-ui mt-1 text-[11px] text-ink-2">
                      {tier.quoteSource}{' '}
                      {tier.cite.map((n) => (
                        <a key={n} href={`#ref-${n}`} className="ml-0.5 font-semibold text-crimson hover:underline">
                          [{n}]
                        </a>
                      ))}
                    </footer>
                  </blockquote>
                </div>
              );
            })}
          </div>
        </div>

        {/* ==================== TẦNG 2: DÒNG THỜI GIAN LỊCH SỬ ==================== */}
        <div className="mt-7 border-t border-rule pt-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <p className="font-ui text-[13px] font-semibold text-ink">
              Dòng thời gian giáo huấn về sự điều độ (1522 đến 1550s)
            </p>
            <div className="font-ui flex flex-wrap items-center gap-3 text-[11px] text-ink-2">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-excess" aria-hidden="true" />
                Cảnh báo thái quá
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-peace" aria-hidden="true" />
                Giáo huấn điều độ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-crimson" aria-hidden="true" />
                Discreta Caritas
              </span>
            </div>
          </div>

          {/* Trục ngang 6 mốc (cuộn ngang có snap trên mobile) */}
          <div className="relative -mx-1 overflow-x-auto px-1 pt-1.5 pb-2.5">
            <div
              role="tablist"
              aria-label="Dòng thời gian lịch sử giáo huấn điều độ (1522–1550s)"
              className="relative grid min-w-[560px] grid-cols-6 gap-1"
            >
              {/* Đường trục mảnh */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[21px] right-[8%] left-[8%] h-px bg-rule-strong"
              />
              {TIMELINE_MILESTONES.map((ms, idx) => {
                const selected = idx === milestoneIdx;
                const st = CATEGORY_STYLES[ms.category];
                return (
                  <button
                    key={ms.id}
                    id={getTimeTabId(idx)}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={getTimePanelId(idx)}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setMilestoneIdx(idx)}
                    onKeyDown={(e) =>
                      handleTabKeyDown(e, {
                        count: TIMELINE_MILESTONES.length,
                        currentIndex: idx,
                        onSelect: setMilestoneIdx,
                        getTabId: getTimeTabId,
                      })
                    }
                    className={`font-ui relative z-10 flex cursor-pointer flex-col items-center rounded-md px-1.5 py-2.5 text-center transition-colors ${
                      selected
                        ? 'border border-rule-strong bg-surface shadow-xs'
                        : 'border border-transparent hover:bg-surface/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 bg-card transition-transform ${
                        selected ? 'scale-125 border-ink' : 'border-rule-strong'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${st.dot}`} />
                    </span>
                    <span
                      className={`mt-2 text-[11px] font-semibold tabular-nums ${
                        selected ? st.text : 'text-ink'
                      }`}
                    >
                      {ms.year}
                    </span>
                    <span className="mt-0.5 text-[10.5px] leading-tight text-ink-2">
                      {ms.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thẻ chi tiết mốc đang chọn */}
          <div className="mt-3">
            {TIMELINE_MILESTONES.map((ms, idx) => {
              const selected = idx === milestoneIdx;
              const st = CATEGORY_STYLES[ms.category];
              return (
                <div
                  key={ms.id}
                  id={getTimePanelId(idx)}
                  role="tabpanel"
                  aria-labelledby={getTimeTabId(idx)}
                  hidden={!selected}
                  className={`border border-rule border-l-[3px] bg-card/85 p-4 ${st.border} ${
                    !selected ? 'print-show-all mt-3' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-ui text-sm font-semibold text-ink">
                        <span className={`mr-2 tabular-nums ${st.text}`}>{ms.year}</span>
                        {ms.title}
                      </p>
                      <p className="font-ui mt-0.5 text-xs font-medium text-ink-2">{ms.headline}</p>
                    </div>
                    <span className={`font-ui border px-2 py-0.5 text-[11px] font-medium ${st.badge}`}>
                      {ms.categoryLabel}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 divide-y divide-rule border-t border-rule pt-3 md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="pb-3 md:pr-4 md:pb-0">
                      <p className="font-ui text-xs font-semibold text-ink-2">
                        Bối cảnh lịch sử
                      </p>
                      <p className="font-ui mt-1 text-xs leading-relaxed text-ink">{ms.context}</p>
                    </div>
                    <div className="pt-3 md:pt-0 md:pl-4">
                      <p className="font-ui text-xs font-semibold text-crimson">
                        Chỉ dẫn của Thánh Inhã
                      </p>
                      <p className="font-ui mt-1 text-xs leading-relaxed text-ink">
                        {ms.guidance}{' '}
                        {ms.cite.map((n) => (
                          <a key={n} href={`#ref-${n}`} className="ml-0.5 font-semibold text-crimson hover:underline">
                            [{n}]
                          </a>
                        ))}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ghi chú tổng kết ngắn */}
        <p className="font-ui mt-5 border-t border-rule pt-3 text-[11.5px] leading-relaxed text-ink-2">
          Tầng trên: Sách <em>Linh Thao</em> dẫn người cầu nguyện đi từ hoạt động dày đặc của lý trí xuống sự đơn sơ tối đa, chỉ còn một từ, một hơi thở và ánh nhìn yêu mến hướng về Thiên Chúa.{' '}
          Tầng dưới: Hành trình từ Manresa đến bản Hiến Pháp cho thấy chính Thánh Inhã đã nhiều lần yêu cầu giảm bớt sự thái quá để bảo vệ sức khỏe và chiều sâu tương quan với Chúa.
        </p>
      </div>
    </Figure>
  );
}
