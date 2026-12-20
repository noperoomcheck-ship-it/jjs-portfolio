import { useState } from 'react';
import type {
  HeroCopy,
  ProjectCategory,
  ProjectItem,
  SketchDiagramRef,
  SpatialFocusMetric,
  SwatchCardDef,
} from '../types/portfolio';
import type { LightboxPayload } from './MediaLightbox';
import { getCategoryLabel } from './WorkCard';

interface PaletteShowcaseSectionProps {
  eyebrow: string;
  heading: string;
  swatches: SwatchCardDef[];
  onCopyHex: (hex: string) => void;
}

const DEFAULT_SWATCHES: SwatchCardDef[] = [
  { label: 'HEX #FFF083', hex: '#FFF083', inkHex: '#222222' },
  { label: 'HEX #E9E9E9', hex: '#E9E9E9', inkHex: '#222222' },
  { label: 'HEX #F8F8F8', hex: '#F8F8F8', inkHex: '#222222' },
  { label: 'HEX #191718', hex: '#191718', inkHex: '#FFFFFF' },
];

/**
 * 03_palette_dotted_header:
 * Light #F8F8F8 canvas + 8px 1px dotted header + stacked curved Aa color specimen cards.
 */
export function PaletteShowcaseSection({
  eyebrow,
  heading,
  swatches,
  onCopyHex,
}: PaletteShowcaseSectionProps) {
  const cards = swatches.length >= 2 ? swatches.slice(0, 4) : DEFAULT_SWATCHES;
  const [frontIndex, setFrontIndex] = useState<number>(cards.length - 1);

  return (
    <section className="aw-canvas-section" id="palette" aria-label="컬러 및 타이포그래피 스펙">
      <div className="aw-container">
        <div className="aw-section-head dotted-rule">
          <span className="aw-eyebrow">{eyebrow}</span>
          <span className="aw-head-meta">Inter Tight × Pretendard Variable</span>
        </div>

        <div className="aw-palette-split">
          <div className="aw-palette-copy">
            <h2 className="aw-heading-md">{heading}</h2>
            <p className="aw-body-light">
              상단 쇼케이스 밴드(#E9E9E9)와 하단 페이퍼 캔버스(#F8F8F8)를
              테두리 대신 면 전환과 8px 점선 디바이더로 구분하고, 다크 스테이지(#191718)와
              포커스 옐로우(#FFF083)로 공간 도판을 선명하게 대비시킵니다.
            </p>
            <div className="aw-type-readout">
              <div className="aw-type-sample">Aa 가나다 01–06</div>
              <div className="aw-type-caption">
                Display: Inter Tight · Body: Pretendard 300/500 · Drawings: JetBrains Mono
              </div>
            </div>
          </div>

          <div
            className="aw-palette-stack"
            role="group"
            aria-label="컬러 팔레트 Aa 카드 스택"
          >
            {cards.map((card, i) => {
              const isFront = i === frontIndex;
              const relOffset = i - frontIndex;
              const tx = isFront ? 12 : relOffset * 34;
              const zIndex = isFront ? 10 : cards.length - Math.abs(relOffset);

              return (
                <button
                  key={card.hex}
                  type="button"
                  className={`aw-aa-card ${isFront ? 'is-front' : 'is-back'}`}
                  data-cursor="Inspect"
                  style={{
                    backgroundColor: card.hex,
                    color: card.inkHex,
                    transform: `translateX(${tx}px) scale(${isFront ? 1 : 0.96})`,
                    zIndex,
                  }}
                  onClick={() => {
                    setFrontIndex(i);
                    onCopyHex(card.hex);
                  }}
                >
                  <div className="aw-aa-card-top">
                    <span className="aw-aa-hex">{card.label}</span>
                    <span className="aw-aa-action" aria-hidden="true">
                      ⌕
                    </span>
                  </div>
                  <div className="aw-aa-glyph" aria-hidden="true">
                    Aa
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface DisciplinesStatementSectionProps {
  heroCopy: HeroCopy;
  activeSearch: string;
  onFilterTagClick: (tag: string) => void;
}

/**
 * Disciplines hairline pills + Editorial architectural statement on #F8F8F8.
 */
export function DisciplinesStatementSection({
  heroCopy,
  activeSearch,
  onFilterTagClick,
}: DisciplinesStatementSectionProps) {
  return (
    <section
      className="aw-canvas-section aw-statement-section"
      aria-label="설계 영역 및 에디토리얼 스테이트먼트"
    >
      <div className="aw-container">
        <div className="aw-statement-inner dotted-rule">
          <div className="aw-pill-tags" role="list" aria-label="설계 역량 및 툴 키워드">
            {heroCopy.disciplineTags.map((tag) => {
              const isSelected =
                activeSearch.trim().toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  role="listitem"
                  className={`aw-discipline-pill ${isSelected ? 'is-active' : ''}`}
                  onClick={() => onFilterTagClick(isSelected ? '' : tag)}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <div className="aw-statement-grid">
            <h2 className="aw-statement-heading">{heroCopy.statementHeading}</h2>
            <p className="aw-body-light aw-statement-body">
              {heroCopy.statementBody}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

interface InsideLookSvgSectionProps {
  eyebrow: string;
  heading: string;
  project04: ProjectItem | undefined;
  onOpenLightbox: (payload: LightboxPayload) => void;
  onOpenProject04: (triggerEl: HTMLElement | null) => void;
}

/**
 * 04_inside_look: 2-column showcase of pure B&W vector SVG sketches (00_shared/diagrams/*.svg)
 * placed directly on bright crisp gallery paper plates so hairlines remain ultra-sharp.
 */
export function InsideLookSvgSection({
  eyebrow,
  heading,
  project04,
  onOpenLightbox,
  onOpenProject04,
}: InsideLookSvgSectionProps) {
  const diagrams: SketchDiagramRef[] =
    project04?.embeddedDeliverables?.sketchDiagrams || [
      {
        id: 'diag-comp',
        title: 'Before / After 생활 고도 비교 선화',
        svgPath: './assets/diagrams/lifestyle_comparison_sketch.svg',
        pngPath: './assets/diagrams/lifestyle_comparison_sketch.png',
        caption: '바닥(FL) → 착좌(SEAT) → 허리(WAIST) → 눈높이(EYE)',
      },
      {
        id: 'diag-entrance',
        title: '현관문 인근 안전 동선 선화',
        svgPath: './assets/diagrams/entrance_detail_sketch.svg',
        pngPath: './assets/diagrams/entrance_detail_sketch.png',
        caption: '착화 벤치 · 벽부 안전바 · 반려견 매트',
      },
      {
        id: 'diag-before',
        title: 'Before 좌식 · 허리 숙임 진단 선화',
        svgPath: './assets/diagrams/lifestyle_before_sketch.svg',
        pngPath: './assets/diagrams/lifestyle_before_sketch.png',
        caption: '개선 전 바닥 중심 생활 동선',
      },
      {
        id: 'diag-after',
        title: 'After 안방 입식 고도 상승 선화',
        svgPath: './assets/diagrams/lifestyle_after_sketch.svg',
        pngPath: './assets/diagrams/lifestyle_after_sketch.png',
        caption: '입식 식탁 · 눈높이 시선 · 반려견 안락 존',
      },
    ];

  return (
    <section className="aw-canvas-section" id="drawings" aria-label="흑백 벡터 스케치 선화 아카이브">
      <div className="aw-container">
        <div className="aw-section-head dotted-rule">
          <span className="aw-eyebrow">{eyebrow}</span>
          <button
            type="button"
            className="aw-underlined-link"
            data-cursor="Dossier ↗"
            onClick={(e) => onOpenProject04(e.currentTarget)}
          >
            04 상대원3동 Before ↔ After 슬라이더 보기 ↗
          </button>
        </div>

        <h2 className="aw-heading-lg aw-insidelook-title">{heading}</h2>

        <div className="aw-insidelook-grid">
          {diagrams.map((diag, idx) => {
            const src = diag.svgPath || diag.pngPath || '';
            return (
              <figure key={diag.id} className="aw-diagram-figure">
                <button
                  type="button"
                  className="aw-diagram-plate"
                  data-cursor="CAD ZOOM"
                  onClick={() =>
                    src &&
                    onOpenLightbox({
                      src,
                      title: diag.title,
                    })
                  }
                  aria-label={`${diag.title} 1x-3x 확대 보기`}
                >
                  <span className="aw-diagram-plate-meta">
                    <span>SVG 0{idx + 1}</span>
                    <span>PAN-ZOOM 1X–3X ↗</span>
                  </span>
                  <div className="aw-diagram-plate-canvas">
                    <img src={src} alt={diag.title} loading="lazy" />
                  </div>
                </button>
                <figcaption className="aw-diagram-caption">
                  <strong>{diag.title}</strong>
                  {diag.caption && <span>{diag.caption}</span>}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface SpatialFocusAndLedgerSectionProps {
  metrics: SpatialFocusMetric[];
  indexEyebrow: string;
  indexHeading: string;
  projects: ProjectItem[];
  categories: ProjectCategory[];
  searchQuery: string;
  onClearSearch: () => void;
  onOpenProject: (slug: string, triggerEl: HTMLElement | null) => void;
}

/**
 * 05_score_bars (4-column bar track) + 06_dotted_table (.tb-dotteds 01~06 archive ledger).
 */
export function SpatialFocusAndLedgerSection({
  metrics,
  indexEyebrow,
  indexHeading,
  projects,
  categories,
  searchQuery,
  onClearSearch,
  onOpenProject,
}: SpatialFocusAndLedgerSectionProps) {
  return (
    <section className="aw-canvas-section" id="index" aria-label="공간 집중도 및 전체 아카이브 색인">
      <div className="aw-container">
        {metrics.length > 0 && (
          <div className="aw-score-section dotted-rule">
            <div className="aw-eyebrow" style={{ marginBottom: '20px' }}>
              Spatial Focus &amp; Discipline Balance
            </div>
            <div className="aw-score-grid">
              {metrics.map((m) => (
                <div key={m.id} className="aw-score-col">
                  <div className="aw-score-meta-top">
                    <span>{m.label}</span>
                    <strong>{m.weightLabel}</strong>
                  </div>
                  <div className="aw-score-track" aria-hidden="true">
                    <div
                      className="aw-score-fill"
                      style={{ width: `${Math.max(8, Math.min(100, m.fillPercent))}%` }}
                    />
                  </div>
                  <div className="aw-score-meta-bot">{m.scoreValue}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="aw-ledger-wrap">
          <div className="aw-section-head dotted-rule">
            <div>
              <span className="aw-eyebrow">{indexEyebrow}</span>
              <h2 className="aw-heading-md" style={{ marginTop: '6px' }}>
                {indexHeading}
              </h2>
            </div>
            <div className="aw-ledger-meta-right">
              {searchQuery && (
                <button
                  type="button"
                  className="aw-underlined-link"
                  onClick={onClearSearch}
                >
                  Clear filter “{searchQuery}” ×
                </button>
              )}
              <span>{projects.length} Entries (Including 05·06 Slots)</span>
            </div>
          </div>

          <div className="tb-dotteds-scroll">
            <table className="tb-dotteds" aria-label="전체 작업 목록 01~06 색인 테이블">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Project &amp; Subtitle</th>
                  <th>Category</th>
                  <th>Tools / Period</th>
                  <th className="tb-col-final">Dossier</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((proj) => {
                  const catLabel = getCategoryLabel(categories, proj.categoryId);
                  const toolsText =
                    proj.overview.toolsUsed.slice(0, 4).join(' · ') || 'Expandable Slot';
                  const actionLabel =
                    proj.slotState === 'in_progress'
                      ? '진행 중 ↗'
                      : proj.slotState === 'coming_folder'
                        ? '준비 중 ↗'
                        : proj.slotState === 'forthcoming'
                          ? 'FORTHCOMING'
                          : 'OPEN ↗';

                  return (
                    <tr
                      key={proj.id}
                      className="tb-row-interactive"
                      data-cursor={proj.slotState === 'forthcoming' ? 'Slot' : 'Open ↗'}
                      tabIndex={0}
                      onClick={(e) => onOpenProject(proj.slug, e.currentTarget)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onOpenProject(proj.slug, e.currentTarget);
                        }
                      }}
                    >
                      <td className="tb-cell-no">{proj.indexNumber}</td>
                      <td className="tb-cell-title">
                        <strong>{proj.title}</strong>
                        {proj.subtitle && <span>{proj.subtitle}</span>}
                      </td>
                      <td className="tb-cell-cat">{catLabel}</td>
                      <td className="tb-cell-tools">
                        {toolsText}
                        <small>
                          {[proj.period.startDate, proj.period.endDate]
                            .filter(Boolean)
                            .join(' – ')}
                        </small>
                      </td>
                      <td className="tb-col-final tb-cell-open">{actionLabel}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
