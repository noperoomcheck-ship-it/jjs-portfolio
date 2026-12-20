import { useEffect, useRef, useState } from 'react';
import type { OwnerProfile, ProjectItem } from '../types/portfolio';

interface HeroStageProps {
  owner: OwnerProfile;
  skillsLine: string;
  activeWorksCount: number;
  forthcomingCount: number;
  projects: ProjectItem[];
  onOpenProject: (slug: string, triggerEl: HTMLElement | null) => void;
  onExploreArchive: () => void;
}

interface SpotlightPlate {
  id: string;
  slug: string;
  index: string;
  label: string;
  spec: string;
  imageUrl: string;
  alt: string;
}

const HERO_PLATES: SpotlightPlate[] = [
  {
    id: 'plate-flaneur-1f',
    slug: 'flaneur-vinyl-complex',
    index: '01',
    label: 'FLÂNEUR · 1F GALLERY VOID',
    spec: 'AUTOCAD · SKETCHUP · ENSCAPE',
    imageUrl: './assets/works/flaneur/cover-1f-gallery.jpg',
    alt: '플라뇌르 1층 브릭 보이드 & 아카이브 공간 렌더',
  },
  {
    id: 'plate-flaneur-2f',
    slug: 'flaneur-vinyl-complex',
    index: '01B',
    label: 'FLÂNEUR · 2F MEZZANINE',
    spec: 'STEEL · BRICK · DAYLIGHT',
    imageUrl: './assets/works/flaneur/2f-mezzanine-cafe.jpg',
    alt: '플라뇌르 2층 메자닌 공간 렌더',
  },
  {
    id: 'plate-daangn',
    slug: 'daangn-node-pavilion',
    index: '03',
    label: 'DAANGN NODE · MODULAR AXON',
    spec: '6×6M PAVILION · TERRAZZO · OAK',
    imageUrl: './assets/works/daangn-node/cover-axon-matrix.png',
    alt: '당근 노드 프로젝트 모듈러 액소노메트릭 매트릭스',
  },
  {
    id: 'plate-sangdaewon',
    slug: 'sangdaewon-senior-interior',
    index: '04',
    label: 'SANGDAEWON · LIVING SKETCH',
    spec: 'ELEVATION BEFORE↔AFTER · ONGOING',
    imageUrl: './assets/diagrams/lifestyle_comparison_sketch.svg',
    alt: '상대원3동 어르신·반려견 생활 고도 비교 흑백 선화 스케치',
  },
];

export function HeroStage({
  owner,
  skillsLine,
  activeWorksCount,
  forthcomingCount,
  onOpenProject,
  onExploreArchive,
}: HeroStageProps) {
  const [selectedLeadIdx, setSelectedLeadIdx] = useState(0);
  const stageRef = useRef<HTMLElement | null>(null);
  const leadLayerRef = useRef<HTMLButtonElement | null>(null);
  const subLeftLayerRef = useRef<HTMLButtonElement | null>(null);
  const subRightLayerRef = useRef<HTMLButtonElement | null>(null);

  const leadPlate = HERO_PLATES[selectedLeadIdx] ?? HERO_PLATES[0];
  const secondaryLeft = HERO_PLATES[2]; // 당근 노드
  const secondaryRight = HERO_PLATES[3]; // 상대원3동 펜화

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (leadLayerRef.current) {
        leadLayerRef.current.style.transform = `translate3d(${(currentX * 14).toFixed(2)}px, ${(currentY * 10).toFixed(2)}px, 0)`;
      }
      if (subLeftLayerRef.current) {
        subLeftLayerRef.current.style.transform = `translate3d(${(currentX * -8).toFixed(2)}px, ${(currentY * -6).toFixed(2)}px, 0)`;
      }
      if (subRightLayerRef.current) {
        subRightLayerRef.current.style.transform = `translate3d(${(currentX * 18).toFixed(2)}px, ${(currentY * 14).toFixed(2)}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    stage.addEventListener('pointermove', onPointerMove, { passive: true });
    stage.addEventListener('pointerleave', onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const padTwo = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <section
      ref={stageRef}
      className="hero-stage-band"
      id="hero"
      aria-label="대표 렌더 쇼케이스"
    >
      <div className="container hero-stage-grid">
        <div className="hero-stage-left">
          <div className="hero-eyebrow-row">
            <span className="monogram-seal hero-seal-mini" aria-hidden="true">
              {owner.avatar.fallbackInitials}
            </span>
            <div>
              <div className="mono-index hero-accent-label">
                00 / {owner.englishName || 'SPATIAL · INTERIOR · EXHIBITION'}
              </div>
              <div className="hero-role-sub">{owner.headlineRole}</div>
            </div>
          </div>

          <h1 className="hero-stage-headline">
            공간과 고도를 설계하는{'\n'}건축·인테리어 작업 도록.
          </h1>

          <div className="hero-spec-strip">
            <div className="mono-index">{skillsLine}</div>
            <div className="mono-index hero-slot-count">
              {padTwo(activeWorksCount)} ACTIVE WORKS · {padTwo(forthcomingCount)}{' '}
              FORTHCOMING
            </div>
          </div>

          <div className="hero-stage-selector" role="group" aria-label="대표 렌더 전환">
            <div className="mono-index" style={{ marginBottom: '0.45rem' }}>
              STAGE SPOTLIGHT PLATES
            </div>
            <div className="hero-selector-list">
              {HERO_PLATES.map((plate, idx) => (
                <button
                  key={plate.id}
                  type="button"
                  className={`hero-plate-tab ${
                    selectedLeadIdx === idx ? 'is-active' : ''
                  }`}
                  data-cursor="SPOTLIGHT"
                  onClick={() => setSelectedLeadIdx(idx)}
                >
                  <span className="mono-index">{plate.index}</span>
                  <span>{plate.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hero-stage-actions">
            <button
              type="button"
              className="arch-btn arch-btn-ink"
              data-cursor="ARCHIVE ↓"
              onClick={onExploreArchive}
            >
              EXPLORE ARCHIVE ↓
            </button>
            <button
              type="button"
              className="arch-btn"
              data-cursor="VIEW ↗"
              onClick={(e) => onOpenProject(leadPlate.slug, e.currentTarget)}
            >
              OPEN {leadPlate.index} DOSSIER ↗
            </button>
          </div>
        </div>

        <div className="hero-parallax-stage" aria-label="포인터 반응형 공간 렌더 스테이지">
          <div className="hero-stage-gridlines" aria-hidden="true" />

          <button
            ref={leadLayerRef}
            type="button"
            className="hero-lead-plate"
            data-cursor="VIEW ↗"
            onClick={(e) => onOpenProject(leadPlate.slug, e.currentTarget)}
          >
            <div className="hero-lead-frame plate-frame">
              <img src={leadPlate.imageUrl} alt={leadPlate.alt} />
              <span className="plate-tick plate-tick-tl" aria-hidden="true" />
              <span className="plate-tick plate-tick-tr" aria-hidden="true" />
              <span className="plate-tick plate-tick-bl" aria-hidden="true" />
              <span className="plate-tick plate-tick-br" aria-hidden="true" />
              <span className="hero-lead-stamp mono-index">
                {leadPlate.index} · {leadPlate.label} · VIEW ↗
              </span>
            </div>
          </button>

          <div className="hero-sub-plates">
            <button
              ref={subLeftLayerRef}
              type="button"
              className="hero-sub-plate plate-chamfer"
              data-cursor="VIEW ↗"
              onClick={(e) => onOpenProject(secondaryLeft.slug, e.currentTarget)}
            >
              <div className="plate-frame hero-sub-frame">
                <img src={secondaryLeft.imageUrl} alt={secondaryLeft.alt} />
              </div>
              <div className="hero-sub-meta mono-index">
                <span>{secondaryLeft.index} · DAANGN NODE</span>
                <span>AXON MATRIX</span>
              </div>
            </button>

            <button
              ref={subRightLayerRef}
              type="button"
              className="hero-sub-plate"
              data-cursor="VIEW ↗"
              onClick={(e) => onOpenProject(secondaryRight.slug, e.currentTarget)}
            >
              <div className="plate-frame hero-sub-frame">
                <img src={secondaryRight.imageUrl} alt={secondaryRight.alt} />
              </div>
              <div className="hero-sub-meta mono-index">
                <span className="hero-accent-label">
                  {secondaryRight.index} · SANGDAEWON
                </span>
                <span>BEFORE↔AFTER</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
