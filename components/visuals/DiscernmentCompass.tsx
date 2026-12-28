'use client';

import { useId, useState } from 'react';
import {
  COMPASS_COLUMNS,
  COMPASS_ROW_LABELS,
  DISCERNMENT_SCENARIOS,
  type CompassZone,
} from '@/lib/visual-data/compass';
import { handleTabKeyDown } from '@/components/ui/Tabs';
import { Figure } from './Figure';

const ZONE_STYLE: Record<
  CompassZone,
  {
    topBar: string;
    cardBorder: string;
    cardBg: string;
    badge: string;
    label: string;
    leftBar: string;
    tabActive: string;
    verdictPill: string;
  }
> = {
  excess: {
    topBar: 'border-t-[3px] border-t-excess',
    cardBorder: 'border-rule',
    cardBg: 'bg-card',
    badge: 'bg-[var(--tint-excess)] text-excess border-excess/30',
    label: 'text-excess',
    leftBar: 'border-l-excess',
    tabActive: 'border-excess bg-[var(--tint-excess)] text-excess',
    verdictPill: 'bg-excess text-page',
  },
  middle: {
    topBar: 'border-t-[3.5px] border-t-peace',
    cardBorder: 'border-peace/60 shadow-sm',
    cardBg: 'bg-[var(--tint-peace)]',
    badge: 'bg-peace text-page border-peace',
    label: 'text-peace',
    leftBar: 'border-l-peace',
    tabActive: 'border-peace bg-[var(--tint-peace)] text-peace',
    verdictPill: 'bg-peace text-page',
  },
  acedia: {
    topBar: 'border-t-[3px] border-t-acedia',
    cardBorder: 'border-rule',
    cardBg: 'bg-card',
    badge: 'bg-[var(--tint-acedia)] text-acedia border-acedia/30',
    label: 'text-acedia',
    leftBar: 'border-l-acedia',
    tabActive: 'border-acedia bg-[var(--tint-acedia)] text-acedia',
    verdictPill: 'bg-acedia text-page',
  },
};

export function DiscernmentCompass() {
  // Mặc định chọn Tình huống 2: "Khô khan muốn bỏ giờ nguyện" (index 1)
  const [scenarioIdx, setScenarioIdx] = useState(1);
  const uid = useId();

  const getTabId = (i: number) => `${uid}-compass-tab-${i}`;
  const getPanelId = (i: number) => `${uid}-compass-panel-${i}`;

  return (
    <Figure
      number={3}
      caption="La bàn phân định: phân biệt lược bớt đích thực (Discreta Caritas) với nhiệt thành quá tải và sầu khổ, lười biếng thiêng liêng (Acedia)."
    >
      <div className="px-4 py-5 sm:px-6 sm:py-6">
        {/* Tiêu đề */}
        <div className="border-b border-rule pb-3.5">
          <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
            La bàn phân định: phân biệt lược bớt đích thực với sầu khổ và lười biếng thiêng liêng
          </h3>
        </div>

        {/* ==================== TẦNG 1: PHỔ & MA TRẬN 3 TRẠNG THÁI ==================== */}
        <div className="mt-5">
          {/* Dải phổ phân định */}
          <div className="font-ui mb-4 flex flex-wrap items-center justify-between gap-2 border-y border-rule bg-page/70 px-3.5 py-2 text-[11.5px] font-medium">
            <span className="inline-flex items-center gap-1.5 text-excess">
              <span className="h-2 w-2 rounded-full bg-excess" aria-hidden="true" />
              Thái quá: Quá tải việc đạo
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-peace">
              <span className="h-2 w-2 rounded-full bg-peace" aria-hidden="true" />
              Trung đạo Inhã (Đức ái phân định)
            </span>
            <span className="inline-flex items-center gap-1.5 text-acedia">
              Bất cập: Sầu khổ &amp; Lười biếng
              <span className="h-2 w-2 rounded-full bg-acedia" aria-hidden="true" />
            </span>
          </div>

          {/* 3 cột đối chiếu theo 4 tiêu chí */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {COMPASS_COLUMNS.map((col) => {
              const st = ZONE_STYLE[col.zone];
              return (
                <article
                  key={col.zone}
                  className={`flex flex-col border p-4 ${st.topBar} ${st.cardBorder} ${st.cardBg}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-ui border px-2 py-0.5 text-[11px] font-semibold ${st.badge}`}>
                      {col.badge}
                    </span>
                    {col.featured && (
                      <span className="font-ui text-[11px] font-medium text-gold">
                        Trọng tâm
                      </span>
                    )}
                  </div>
                  <h4 className="font-ui mt-2.5 text-[15px] font-semibold text-ink">
                    {col.title}
                  </h4>
                  <p className="font-ui text-[11.5px] italic text-ink-2">{col.subtitle}</p>

                  <dl className="mt-3.5 flex-1 space-y-3 border-t border-rule pt-3">
                    {COMPASS_ROW_LABELS.map((row) => (
                      <div key={row.key} className="border-b border-rule/70 pb-2.5 last:border-b-0 last:pb-0">
                        <dt className={`font-ui text-[11px] font-semibold ${col.featured ? st.label : 'text-ink-2'}`}>
                          {row.label}
                        </dt>
                        <dd className="font-ui mt-1 text-xs leading-relaxed text-ink">
                          {col.rows[row.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>

        {/* ==================== TẦNG 2: THỬ NGHIỆM 3 TÌNH HUỐNG THỰC TẾ ==================== */}
        <div className="mt-7 border-t border-rule pt-6">
          <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-ui text-[13px] font-semibold text-ink">
              Thử nghiệm phân định qua ba tình huống thực tế
            </p>
            <p className="no-print font-ui text-xs text-ink-2">
              Chọn tình huống để xem chẩn đoán và hướng xử lý
            </p>
          </div>

          {/* Tabs 3 tình huống */}
          <div
            role="tablist"
            aria-label="Ba tình huống thử nghiệm phân định"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {DISCERNMENT_SCENARIOS.map((sc, idx) => {
              const selected = idx === scenarioIdx;
              const st = ZONE_STYLE[sc.verdictTone];
              return (
                <button
                  key={sc.id}
                  id={getTabId(idx)}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={getPanelId(idx)}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setScenarioIdx(idx)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(e, {
                      count: DISCERNMENT_SCENARIOS.length,
                      currentIndex: idx,
                      onSelect: setScenarioIdx,
                      getTabId,
                    })
                  }
                  className={`font-ui flex cursor-pointer items-center gap-2.5 rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    selected
                      ? `${st.tabActive} font-semibold shadow-xs`
                      : 'border-rule bg-page/60 text-ink-2 hover:border-rule-strong hover:text-ink'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                      selected ? st.verdictPill : 'bg-surface text-ink-2 border border-rule-strong'
                    }`}
                  >
                    {sc.number}
                  </span>
                  <span className="leading-snug">{sc.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Panel kết quả phân định */}
          <div className="mt-3.5">
            {DISCERNMENT_SCENARIOS.map((sc, idx) => {
              const selected = idx === scenarioIdx;
              const st = ZONE_STYLE[sc.verdictTone];
              return (
                <div
                  key={sc.id}
                  id={getPanelId(idx)}
                  role="tabpanel"
                  aria-labelledby={getTabId(idx)}
                  hidden={!selected}
                  className={`border border-rule border-l-[3.5px] bg-card/85 p-4 ${st.leftBar} ${
                    !selected ? 'print-show-all mt-3' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`font-ui px-2.5 py-1 text-[11.5px] font-semibold ${st.verdictPill}`}>
                      {sc.verdict}
                    </span>
                    <span className="font-ui text-xs text-ink-2">
                      {sc.sourcePill}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <p className="font-ui text-xs font-semibold text-ink-2">
                      Tình huống thực tế
                    </p>
                    <p className="font-ui mt-1 text-[13px] font-medium leading-relaxed text-ink">
                      {sc.situation}
                    </p>
                  </div>

                  <div className="mt-3.5 grid grid-cols-1 divide-y divide-rule border-t border-rule pt-3 md:grid-cols-2 md:divide-x md:divide-y-0">
                    <div className="pb-3 md:pr-4 md:pb-0">
                      <p className="font-ui text-xs font-semibold text-ink-2">
                        Chẩn đoán thiêng liêng
                      </p>
                      <p className="font-ui mt-1.5 text-xs leading-relaxed text-ink">
                        {sc.diagnosis}
                      </p>
                    </div>
                    <div className="pt-3 md:pt-0 md:pl-4">
                      <p className={`font-ui text-xs font-semibold ${st.label}`}>
                        Hành động phân định cụ thể
                      </p>
                      <p className="font-ui mt-1.5 text-xs leading-relaxed text-ink">
                        {sc.action}{' '}
                        {sc.cite.map((n) => (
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

        {/* Nguyên tắc vàng của Thánh Inhã */}
        <div className="mt-5 rounded border border-gold/40 bg-[var(--tint-gold)] px-4 py-3">
          <p className="font-ui text-xs leading-relaxed text-ink">
            <span className="text-crimson">Nguyên tắc vàng của Thánh Inhã:</span> Chỉ thực hiện việc lược bớt trong thời gian bình an và an ủi thiêng liêng dưới ánh sáng{' '}
            <em>đức ái phân định</em> (Hiến Pháp 582); tuyệt đối không cắt giảm hay thay đổi quyết định cầu nguyện giữa cơn sầu khổ (Linh Thao 12, 13, 318, 319).
          </p>
        </div>
      </div>
    </Figure>
  );
}
