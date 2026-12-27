'use client';

import { useId, useState } from 'react';
import { GRACE_STAGES } from '@/lib/visual-data/grace';
import { handleTabKeyDown } from '@/components/ui/Tabs';
import { Figure } from './Figure';

export function GraceSubtractionDiagram() {
  // Mặc định chọn Giai đoạn II (Bộ lọc Thinh lặng & Bình tâm) làm trục chuyển hóa trung tâm
  const [activeIdx, setActiveIdx] = useState(1);
  const uid = useId();
  const getTabId = (i: number) => `${uid}-grace-tab-${i}`;
  const getPanelId = (i: number) => `${uid}-grace-panel-${i}`;

  return (
    <Figure
      number={1}
      caption="Lược bớt tiếng ồn và bận tâm mở ra không gian cho sự phong phú của ân sủng."
    >
      <div className="px-4 py-5 sm:px-6 sm:py-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-3">
          <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
            Lược bớt tiếng ồn và bận tâm mở ra không gian cho sự phong phú của ân sủng
          </h3>
          <p className="no-print font-ui text-xs text-ink-2">
            Chọn từng chặng để đối chiếu
          </p>
        </div>

        {/* Bản khắc nét mảnh (Hairline Editorial Engraving SVG) */}
        <div className="overflow-hidden border border-rule bg-page/80 px-2 py-4 sm:px-4">
          <svg
            viewBox="0 0 880 300"
            role="img"
            aria-labelledby={`${uid}-svg-title ${uid}-svg-desc`}
            className="mx-auto block h-auto w-full max-w-[840px]"
          >
            <title id={`${uid}-svg-title`}>
              Lược bớt tiếng ồn và bận tâm mở ra không gian cho sự phong phú của ân sủng
            </title>
            <desc id={`${uid}-svg-desc`}>
              Ba giai đoạn: bên trái là quá tải hình thức với sách chồng, đồng hồ và danh mục dày đặc; ở giữa là vòm ô liu của Thinh lặng và Bình tâm (Tantum Quantum) lọc tan bận tâm; bên phải là chiều sâu Magis với ngọn lửa ân sủng trên mặt nước phẳng lặng và đàn chim bay lên.
            </desc>

            <defs>
              <radialGradient id={`${uid}-flame-halo`} cx="50%" cy="48%" r="48%">
                <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.28" />
                <stop offset="55%" stopColor="var(--accent-gold)" stopOpacity="0.08" />
                <stop offset="100%" stopColor="var(--accent-gold)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={`${uid}-noise-wash`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--ink-secondary)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--ink-secondary)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${uid}-flow`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--ink-secondary)" stopOpacity="0.45" />
                <stop offset="50%" stopColor="var(--accent-gold)" stopOpacity="0.85" />
                <stop offset="100%" stopColor="var(--sem-peace)" stopOpacity="0.85" />
              </linearGradient>
            </defs>

            {/* Đường dẫn tinh tế nối ba vùng */}
            <path
              d="M 245 148 C 305 148, 330 148, 375 148 M 505 148 C 550 148, 575 148, 635 148"
              fill="none"
              stroke={`url(#${uid}-flow)`}
              strokeWidth="1"
              strokeDasharray="3 4"
            />

            {/* ============ VÙNG I: QUÁ TẢI HÌNH THỨC ============ */}
            <g
              className="cursor-pointer transition-opacity duration-200"
              opacity={activeIdx === 0 ? 1 : 0.72}
              onClick={() => setActiveIdx(0)}
            >
              {activeIdx === 0 && (
                <rect
                  x="16"
                  y="14"
                  width="248"
                  height="272"
                  rx="6"
                  fill="var(--tint-excess)"
                  stroke="var(--sem-excess)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
              )}

              {/* Vầng mây bận tâm */}
              <circle cx="140" cy="138" r="96" fill={`url(#${uid}-noise-wash)`} />
              <circle cx="100" cy="118" r="44" fill="var(--bg-surface)" fillOpacity="0.65" stroke="var(--rule-strong)" strokeWidth="0.8" />
              <circle cx="176" cy="112" r="38" fill="var(--bg-surface)" fillOpacity="0.55" stroke="var(--rule-strong)" strokeWidth="0.8" />
              <circle cx="152" cy="176" r="42" fill="var(--bg-surface)" fillOpacity="0.6" stroke="var(--rule-strong)" strokeWidth="0.8" />

              {/* Đồng hồ áp lực thời gian */}
              <g stroke="var(--ink-primary)" strokeWidth="1.15" fill="var(--bg-card)">
                <circle cx="186" cy="78" r="21" />
                <path d="M172 58 L166 53 M200 58 L206 53 M186 57 V52" strokeLinecap="round" />
                <path d="M186 78 V67 M186 78 L195 82" stroke="var(--sem-excess)" strokeWidth="1.35" strokeLinecap="round" />
                <circle cx="216" cy="96" r="11" />
                <path d="M216 96 V90 M216 96 L221 98" strokeWidth="1" strokeLinecap="round" />
              </g>

              {/* Chồng sách nặng */}
              <g stroke="var(--ink-primary)" strokeWidth="1.1" fill="var(--bg-card)">
                <rect x="52" y="106" width="54" height="12" rx="1.5" />
                <rect x="56" y="118" width="56" height="12" rx="1.5" />
                <rect x="49" y="130" width="58" height="13" rx="1.5" />
                <line x1="60" y1="112" x2="98" y2="112" stroke="var(--ink-secondary)" strokeWidth="0.7" />
                <line x1="64" y1="124" x2="104" y2="124" stroke="var(--ink-secondary)" strokeWidth="0.7" />
                <line x1="58" y1="136.5" x2="98" y2="136.5" stroke="var(--ink-secondary)" strokeWidth="0.7" />
              </g>

              {/* Bảng danh mục (Checklist) chồng chéo */}
              <g transform="translate(132 110) rotate(-6)" stroke="var(--ink-primary)" strokeWidth="1.1" fill="var(--bg-card)">
                <rect x="0" y="0" width="48" height="64" rx="2" />
                <rect x="14" y="-5" width="20" height="7" rx="1.5" fill="var(--bg-surface)" />
                <path d="M8 14 L11 17 L16 11" fill="none" stroke="var(--accent-crimson)" strokeWidth="1.2" />
                <line x1="20" y1="15" x2="40" y2="15" stroke="var(--ink-secondary)" strokeWidth="0.9" />
                <path d="M8 27 L11 30 L16 24" fill="none" stroke="var(--accent-crimson)" strokeWidth="1.2" />
                <line x1="20" y1="28" x2="38" y2="28" stroke="var(--ink-secondary)" strokeWidth="0.9" />
                <rect x="8" y="38" width="7" height="7" fill="none" strokeWidth="0.9" />
                <line x1="20" y1="41.5" x2="40" y2="41.5" stroke="var(--ink-secondary)" strokeWidth="0.9" />
                <rect x="8" y="50" width="7" height="7" fill="none" strokeWidth="0.9" />
                <line x1="20" y1="53.5" x2="36" y2="53.5" stroke="var(--ink-secondary)" strokeWidth="0.9" />
              </g>

              {/* Cuộn dây lo âu rối & mũi tên trĩu nặng */}
              <path
                d="M84 168 C70 152, 108 146, 100 166 C92 186, 122 184, 114 166 C106 150, 74 180, 96 190 C116 198, 128 178, 116 172"
                fill="none"
                stroke="var(--ink-primary)"
                strokeWidth="1.1"
              />
              <path
                d="M140 212 C132 220, 148 224, 140 233 M135 229 L140 235 L145 229"
                fill="none"
                stroke="var(--sem-excess)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Nhãn vùng I */}
              <text x="140" y="256" textAnchor="middle" fill="var(--ink-primary)" className="font-ui text-[14px] font-semibold">
                Quá tải hình thức
              </text>
              <text x="140" y="274" textAnchor="middle" fill="var(--ink-secondary)" className="font-ui text-[10.5px]">
                Lo âu · Bổn phận sai lệch
              </text>
            </g>

            {/* ============ VÙNG II: BỘ LỌC THINH LẶNG & BÌNH TÂM ============ */}
            <g
              className="cursor-pointer transition-opacity duration-200"
              opacity={activeIdx === 1 ? 1 : 0.72}
              onClick={() => setActiveIdx(1)}
            >
              {activeIdx === 1 && (
                <rect
                  x="302"
                  y="14"
                  width="276"
                  height="272"
                  rx="6"
                  fill="var(--tint-gold)"
                  stroke="var(--accent-gold)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
              )}

              {/* Vòm hai nhành ô-liu đối xứng */}
              <g fill="none" stroke="var(--accent-gold)" strokeWidth="1.25" strokeLinecap="round">
                {/* Cành trái */}
                <path d="M362 224 C346 164, 356 80, 428 42" />
                {/* Lá trái */}
                <path d="M356 202 Q338 194 342 182 Q355 188 356 202 Z" fill="var(--tint-gold)" />
                <path d="M357 176 Q372 168 369 156 Q356 162 357 176 Z" fill="var(--tint-gold)" />
                <path d="M358 148 Q338 139 343 126 Q356 134 358 148 Z" fill="var(--tint-gold)" />
                <path d="M366 122 Q382 114 380 101 Q366 108 366 122 Z" fill="var(--tint-gold)" />
                <path d="M378 94 Q361 81 369 69 Q380 80 378 94 Z" fill="var(--tint-gold)" />
                <path d="M398 68 Q414 64 414 52 Q401 56 398 68 Z" fill="var(--tint-gold)" />

                {/* Cành phải */}
                <path d="M518 224 C534 164, 524 80, 452 42" />
                {/* Lá phải */}
                <path d="M524 202 Q542 194 538 182 Q525 188 524 202 Z" fill="var(--tint-gold)" />
                <path d="M523 176 Q508 168 511 156 Q524 162 523 176 Z" fill="var(--tint-gold)" />
                <path d="M522 148 Q542 139 537 126 Q524 134 522 148 Z" fill="var(--tint-gold)" />
                <path d="M514 122 Q498 114 500 101 Q514 108 514 122 Z" fill="var(--tint-gold)" />
                <path d="M502 94 Q519 81 511 69 Q500 80 502 94 Z" fill="var(--tint-gold)" />
                <path d="M482 68 Q466 64 466 52 Q479 56 482 68 Z" fill="var(--tint-gold)" />
              </g>

              {/* Thập giá nhỏ ở đỉnh vòm */}
              <path
                d="M440 28 V48 M433 35.5 H447"
                stroke="var(--accent-crimson)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Các mảnh ồn ào tan dần khi đi qua ngưỡng cửa thinh lặng */}
              <g fill="var(--ink-secondary)">
                <circle cx="332" cy="134" r="5" opacity="0.45" />
                <circle cx="348" cy="156" r="4.2" opacity="0.42" />
                <rect x="366" y="124" width="7" height="5" rx="1" opacity="0.34" transform="rotate(18 369 126)" />
                <circle cx="392" cy="144" r="3.4" opacity="0.30" />
                <circle cx="408" cy="162" r="2.6" opacity="0.26" />
                <circle cx="426" cy="136" r="2.2" fill="var(--accent-gold)" opacity="0.55" />
                <circle cx="448" cy="150" r="1.9" fill="var(--accent-gold)" opacity="0.65" />
                <circle cx="472" cy="140" r="1.6" fill="var(--accent-gold)" opacity="0.7" />
                <circle cx="496" cy="154" r="1.4" fill="var(--sem-peace)" opacity="0.6" />
              </g>

              {/* Khẩu hiệu Tantum Quantum trong khoảng trống */}
              <text x="440" y="196" textAnchor="middle" fill="var(--accent-crimson)" className="font-serif text-[12px] italic">
                Tantum Quantum · LT 23
              </text>

              {/* Nhãn vùng II */}
              <text x="440" y="256" textAnchor="middle" fill="var(--ink-primary)" className="font-ui text-[14px] font-semibold">
                Lược bớt &amp; Thinh lặng
              </text>
              <text x="440" y="274" textAnchor="middle" fill="var(--ink-secondary)" className="font-ui text-[10.5px]">
                Bình tâm · Tạo khoảng trống ân sủng
              </text>
            </g>

            {/* ============ VÙNG III: CHIỀU SÂU MAGIS ============ */}
            <g
              className="cursor-pointer transition-opacity duration-200"
              opacity={activeIdx === 2 ? 1 : 0.72}
              onClick={() => setActiveIdx(2)}
            >
              {activeIdx === 2 && (
                <rect
                  x="616"
                  y="14"
                  width="248"
                  height="272"
                  rx="6"
                  fill="var(--tint-peace)"
                  stroke="var(--sem-peace)"
                  strokeWidth="1"
                  strokeDasharray="4 3"
                />
              )}

              {/* Vầng hào quang ấm */}
              <circle cx="740" cy="132" r="88" fill={`url(#${uid}-flame-halo)`} />

              {/* Mặt nước phẳng lặng với vòng gợn đồng tâm */}
              <g fill="none" stroke="var(--sem-peace)">
                <ellipse cx="740" cy="204" rx="92" ry="22" strokeWidth="0.9" opacity="0.35" />
                <ellipse cx="740" cy="204" rx="68" ry="15.5" strokeWidth="1.15" opacity="0.58" />
                <ellipse cx="740" cy="204" rx="44" ry="9.5" strokeWidth="1.25" opacity="0.82" />
                <ellipse cx="740" cy="204" rx="22" ry="4.8" strokeWidth="1.35" />
              </g>

              {/* Ngọn lửa chiêm niệm thanh thoát */}
              <path
                d="M740 94 C758 118, 764 139, 756 154 C751 163, 746 167, 740 167 C734 167, 729 163, 724 154 C716 139, 722 118, 740 94 Z"
                fill="var(--tint-gold)"
                stroke="var(--accent-gold)"
                strokeWidth="1.5"
              />
              <path
                d="M740 116 C749 130, 751 143, 747 152 C745 157, 742 159, 740 159 C738 159, 735 157, 733 152 C729 143, 731 130, 740 116 Z"
                fill="var(--tint-crimson)"
                stroke="var(--accent-crimson)"
                strokeWidth="1"
              />

              {/* Chim bay lên — “đôi cánh nâng ta bay về phía Thiên Chúa” */}
              <g fill="none" stroke="var(--ink-secondary)" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
                <path d="M776 84 Q784 74 791 82 Q798 73 807 79" />
                <path d="M796 108 Q802 101 808 106 Q814 100 821 104" />
                <path d="M768 58 Q774 52 779 57 Q785 51 792 55" opacity="0.8" />
                <path d="M782 128 Q786 123 791 127 Q795 122 800 126" opacity="0.7" />
              </g>

              {/* Nhãn vùng III */}
              <text x="740" y="256" textAnchor="middle" fill="var(--ink-primary)" className="font-ui text-[14px] font-semibold">
                Chiều sâu Magis
              </text>
              <text x="740" y="274" textAnchor="middle" fill="var(--ink-secondary)" className="font-ui text-[10.5px]">
                Tự do · Hiện diện · Gặp gỡ Chúa
              </text>
            </g>
          </svg>
        </div>

        {/* Bộ chọn 3 giai đoạn (WAI-ARIA Tabs) */}
        <div
          role="tablist"
          aria-label="Ba chặng chuyển hóa của phép lược bớt"
          className="no-print mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {GRACE_STAGES.map((item, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={item.id}
                id={getTabId(idx)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={getPanelId(idx)}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) =>
                  handleTabKeyDown(e, {
                    count: GRACE_STAGES.length,
                    currentIndex: idx,
                    onSelect: setActiveIdx,
                    getTabId,
                  })
                }
                className={`font-ui flex cursor-pointer items-center gap-2.5 border-b-2 px-3 py-2 text-left transition-colors ${
                  selected
                    ? 'border-crimson bg-card font-semibold text-crimson'
                    : 'border-rule bg-transparent text-ink-2 hover:border-rule-strong hover:text-ink'
                }`}
              >
                <span className="font-ui text-xs font-semibold text-gold">{item.numeral}.</span>
                <span className="text-xs leading-snug">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Thẻ giải thích chi tiết (in toàn bộ 3 chặng khi xuất PDF) */}
        <div className="mt-3">
          {GRACE_STAGES.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <div
                key={item.id}
                id={getPanelId(idx)}
                role="tabpanel"
                aria-labelledby={getTabId(idx)}
                hidden={!isSelected}
                className={`border-l-2 border-crimson/70 bg-card/80 px-4 py-3.5 ${!isSelected ? 'print-show-all mt-2' : ''}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-ui text-[13px] font-semibold text-ink">
                    {item.numeral}. {item.title}{' '}
                    <span className="font-normal text-ink-2">({item.subtitle})</span>
                  </p>
                  <p className="font-ui text-[11px] text-ink-2">
                    {item.tags.join(' / ')}
                  </p>
                </div>
                <p className="font-ui mt-2 text-xs leading-relaxed text-ink">{item.description}</p>
                <p className="font-ui mt-2 text-[11px] text-ink-2">
                  Cơ sở: {item.sourceNote}{' '}
                  {item.cite.map((n) => (
                    <a key={n} href={`#ref-${n}`} className="ml-0.5 font-semibold text-crimson hover:underline">
                      [{n}]
                    </a>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Figure>
  );
}
