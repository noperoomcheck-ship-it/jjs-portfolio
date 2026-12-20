import { useEffect, useMemo, useRef, useState } from 'react';
import type {
  DetailViewMode,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';
import type { LightboxPayload } from './MediaLightbox';

const PRIMARY_ORDER = [
  'memorial-hall-gacheon',
  'flaneur-vinyl-complex',
  'daangn-node-pavilion',
  'sangdaewon-senior-interior',
];

interface StoryPlate {
  src: string;
  isDrawing?: boolean;
  aspect?: string;
}

interface StoryRow {
  cols: 1 | 2 | 3 | '2-asym';
  items: StoryPlate[];
}

const DAANGN_PROPOSAL_PAGES = Array.from(
  { length: 21 },
  (_, i) => `./assets/works/daangn-node/proposal/p${String(i + 1).padStart(2, '0')}.jpg`
);

const P_SEMESTER_PPT_SLIDES: StoryRow[] = [
  {
    cols: 1,
    items: [{ src: './assets/works/sangdaewon/ppt/s01.jpg', aspect: '16 / 9' }],
  },
  ...Array.from({ length: 10 }, (_, pairIdx) => ({
    cols: 2 as const,
    items: [
      {
        src: `./assets/works/sangdaewon/ppt/s${String(pairIdx * 2 + 2).padStart(2, '0')}.jpg`,
        aspect: '16 / 9',
      },
      {
        src: `./assets/works/sangdaewon/ppt/s${String(pairIdx * 2 + 3).padStart(2, '0')}.jpg`,
        aspect: '16 / 9',
      },
    ],
  })),
];

const STORYTELLING_LAYOUTS: Record<string, StoryRow[]> = {
  'memorial-hall-gacheon': [
    {
      cols: 1,
      items: [{ src: './assets/works/memorial-hall/main-chairs-lake.jpg' }],
    },
    {
      cols: 1,
      items: [{ src: './assets/drawings/memorial-plan.png', isDrawing: true }],
    },
    {
      cols: 2,
      items: [
        { src: './assets/works/memorial-hall/p01_img005_2336x1824.jpg', aspect: '4 / 3' },
        { src: './assets/works/memorial-hall/p01_img006_3840x2996.jpg', aspect: '4 / 3' },
      ],
    },
    {
      cols: 1,
      items: [{ src: './assets/drawings/memorial-section.png', isDrawing: true }],
    },
    {
      cols: 1,
      items: [{ src: './assets/works/memorial-hall/rescue-pillars.jpg' }],
    },
  ],
  'flaneur-vinyl-complex': [
    {
      cols: 1,
      items: [{ src: './assets/works/flaneur/p01_img030_1920x1080.png' }],
    },
    {
      cols: 2,
      items: [
        { src: './assets/works/flaneur/p01_img014_954x537.png', aspect: '16 / 9' },
        { src: './assets/works/flaneur/p01_img003_1024x576.png', aspect: '16 / 9' },
      ],
    },
    {
      cols: 3,
      items: [
        { src: './assets/drawings/flaneur-1f-clean.png', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/drawings/flaneur-2f-clean.png', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/drawings/flaneur-3f-clean.png', isDrawing: true, aspect: '4 / 3' },
      ],
    },
    {
      cols: '2-asym',
      items: [
        { src: './assets/works/flaneur/p01_img004_307x248.png', aspect: '5 / 4' },
        { src: './assets/drawings/flaneur-section.png', isDrawing: true },
      ],
    },
  ],
  // DAANGN: iPad Proposal Reader at top (rendered below) + 9 Figma-selected drawings sequentially
  'daangn-node-pavilion': [
    {
      cols: 2,
      items: [
        { src: './assets/works/daangn-node/p01_img070_3349x1940.jpeg', isDrawing: true, aspect: '16 / 9' },
        { src: './assets/works/daangn-node/p01_img073_3410x1560.jpeg', isDrawing: true, aspect: '16 / 9' },
      ],
    },
    {
      cols: 3,
      items: [
        { src: './assets/works/daangn-node/p01_img069_2483x2455.jpeg', isDrawing: true, aspect: '1 / 1' },
        { src: './assets/works/daangn-node/p01_img071_1508x1618.jpeg', isDrawing: true, aspect: '1 / 1' },
        { src: './assets/works/daangn-node/p01_img072_2004x2043.jpeg', isDrawing: true, aspect: '1 / 1' },
      ],
    },
    {
      cols: 2,
      items: [
        { src: './assets/works/daangn-node/p01_img057_3422x2714.jpeg', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/works/daangn-node/p01_img063_3372x2208.jpeg', isDrawing: true, aspect: '4 / 3' },
      ],
    },
    {
      cols: 2,
      items: [
        { src: './assets/works/daangn-node/p01_img066_3769x2523.jpeg', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/works/daangn-node/p01_img068_3323x2515.jpeg', isDrawing: true, aspect: '4 / 3' },
      ],
    },
  ],
  'sangdaewon-senior-interior': P_SEMESTER_PPT_SLIDES,
};

function getSimpleTitle(project: ProjectItem): string {
  const key = `${project.slug} ${project.id}`.toLowerCase();
  if (key.includes('memorial') || key.includes('0416')) return '0416 memorial';
  if (key.includes('flaneur')) return 'FLÂNEUR';
  if (key.includes('daangn')) return 'DAANGN';
  if (key.includes('sangdaewon') || key.includes('p-semester')) return 'P-실무';
  return project.title.replace(/\s*\([^)]*\)/g, '').trim();
}

function ProjectGeometryGlyph({ slug }: { slug: string }) {
  const key = slug.toLowerCase();
  if (key.includes('memorial') || key.includes('0416')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
        <line x1="3" y1="14" x2="21" y2="14" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (key.includes('flaneur')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (key.includes('daangn')) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19 C4 9, 20 9, 20 19" stroke="currentColor" strokeWidth="1.2" />
        <line x1="4" y1="19" x2="20" y2="19" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
      <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.2" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

interface DetailDrawerProps {
  project: ProjectItem | null;
  allProjects: ProjectItem[];
  categories: ProjectCategory[];
  lightboxOpen: boolean;
  detailMode: DetailViewMode;
  onChangeDetailMode: (mode: DetailViewMode) => void;
  onSelectProject: (slug: string) => void;
  onClose: () => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function DetailDrawer({
  project,
  allProjects,
  categories,
  lightboxOpen,
  detailMode,
  onChangeDetailMode,
  onSelectProject,
  onClose,
  onOpenLightbox,
}: DetailDrawerProps) {
  void categories;
  void detailMode;
  void onChangeDetailMode;

  const panelRef = useRef<HTMLElement | null>(null);
  const [proposalIdx, setProposalIdx] = useState(0);

  const orderedProjects = useMemo(() => {
    const out: ProjectItem[] = [];
    for (const slug of PRIMARY_ORDER) {
      const found = allProjects.find((p) => p.slug === slug);
      if (found) out.push(found);
    }
    return out.length > 0 ? out : allProjects;
  }, [allProjects]);

  useEffect(() => {
    if (!project) return;
    setProposalIdx(0);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (panelRef.current) panelRef.current.scrollTop = 0;
    panelRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project?.slug]);

  useEffect(() => {
    if (!project || lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxOpen, onClose]);

  if (!project) return null;

  const cleanTitle = getSimpleTitle(project);
  const storyRows = STORYTELLING_LAYOUTS[project.slug] || [];
  const isDaangn = project.slug === 'daangn-node-pavilion';
  const isPSemester = project.slug === 'sangdaewon-senior-interior';

  return (
    <section
      ref={panelRef}
      className="jjs-detail-fullscreen is-oftn"
      role="dialog"
      aria-modal="true"
      aria-label={cleanTitle}
      tabIndex={-1}
    >
      <div className="jjs-detail-topbar no-print">
        <button
          type="button"
          className="jjs-detail-close"
          onClick={onClose}
          aria-label="닫기"
        >
          Close ×
        </button>
      </div>

      <div className="jjs-oftn-grid">
        <aside className="jjs-oftn-sidebar no-print" aria-label="프로젝트 목록">
          <div className="jjs-oftn-sidebar-label">PROJECTS</div>
          <nav className="jjs-oftn-nav">
            {orderedProjects.map((p) => {
              const active = p.slug === project.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  className={`jjs-oftn-proj-btn ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectProject(p.slug)}
                >
                  <span className="jjs-oftn-glyph">
                    <ProjectGeometryGlyph slug={p.slug} />
                  </span>
                  <span>{getSimpleTitle(p)}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <article className="jjs-oftn-main">
          <header className="jjs-oftn-head">
            <h1 className="jjs-oftn-title">{cleanTitle}</h1>
            <p className="jjs-oftn-dense-desc">
              {project.overview?.concept || project.oneLiner}
            </p>
          </header>

          {/* DAANGN: iPad 4:3 Proposal Reader */}
          {isDaangn && (
            <div className="jjs-proposal-reader">
              <div className="jjs-proposal-stage">
                <button
                  type="button"
                  className="jjs-detail-img-btn is-paper-mat"
                  onClick={() =>
                    onOpenLightbox({
                      src: DAANGN_PROPOSAL_PAGES[proposalIdx],
                      title: `${cleanTitle} Proposal (${proposalIdx + 1}/${DAANGN_PROPOSAL_PAGES.length})`,
                      isPaperDiagram: true,
                    })
                  }
                >
                  <img
                    src={DAANGN_PROPOSAL_PAGES[proposalIdx]}
                    alt={`${cleanTitle} 제안서 ${proposalIdx + 1}페이지`}
                  />
                </button>
              </div>
              <div className="jjs-proposal-controls no-print">
                <button
                  type="button"
                  className="jjs-proposal-btn"
                  onClick={() =>
                    setProposalIdx((i) => (i - 1 + DAANGN_PROPOSAL_PAGES.length) % DAANGN_PROPOSAL_PAGES.length)
                  }
                >
                  ← Prev
                </button>
                <span className="jjs-proposal-page">
                  {String(proposalIdx + 1).padStart(2, '0')} / {DAANGN_PROPOSAL_PAGES.length}
                </span>
                <button
                  type="button"
                  className="jjs-proposal-btn"
                  onClick={() =>
                    setProposalIdx((i) => (i + 1) % DAANGN_PROPOSAL_PAGES.length)
                  }
                >
                  Next →
                </button>
              </div>
            </div>
          )}

          {/* P-실무: Video Player above PPT Slides */}
          {isPSemester && (
            <div className="jjs-detail-plate jjs-video-lead">
              <video
                src="./assets/works/sangdaewon/p-semester-film.mp4"
                controls
                playsInline
                autoPlay
                muted
                loop
                preload="metadata"
                className="jjs-detail-video"
              />
            </div>
          )}

          {/* Storytelling Rows (Photos + Clean Drawings / PPT Slides) */}
          <div className="jjs-story-flow">
            {storyRows.map((row, rIdx) => (
              <div
                key={`${project.slug}-row-${rIdx}`}
                className={`jjs-story-row cols-${row.cols}`}
              >
                {row.items.map((plate, pIdx) => (
                  <figure key={`${plate.src}-${pIdx}`} className="jjs-detail-plate">
                    <button
                      type="button"
                      className={`jjs-detail-img-btn ${
                        plate.isDrawing ? 'is-paper-mat is-drawing' : ''
                      }`}
                      style={plate.aspect ? { aspectRatio: plate.aspect } : undefined}
                      onClick={() =>
                        onOpenLightbox({
                          src: plate.src,
                          title: cleanTitle,
                          isPaperDiagram: Boolean(plate.isDrawing),
                        })
                      }
                    >
                      <img src={plate.src} alt={cleanTitle} loading="lazy" />
                    </button>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
