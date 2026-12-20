import { useEffect, useMemo, useRef } from 'react';
import type {
  DetailViewMode,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { BeforeAfterSlider } from './BeforeAfterSlider';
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
        { src: './assets/drawings/flaneur-1f-plan.svg', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/drawings/flaneur-2f-plan.svg', isDrawing: true, aspect: '4 / 3' },
        { src: './assets/drawings/flaneur-3f-plan.svg', isDrawing: true, aspect: '4 / 3' },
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
  'daangn-node-pavilion': [
    {
      cols: 1,
      items: [{ src: './assets/works/daangn-node/p01_img004_4003x4096.jpeg' }],
    },
    {
      cols: 3,
      items: [
        { src: './assets/works/daangn-node/p01_img005_819x1260.jpeg', aspect: '2 / 3' },
        { src: './assets/works/daangn-node/p01_img013_1024x1536.jpeg', aspect: '2 / 3' },
        { src: './assets/works/daangn-node/p01_img027_819x1260.jpeg', aspect: '2 / 3' },
      ],
    },
    {
      cols: 2,
      items: [
        { src: './assets/works/daangn-node/p01_img012_2467x4096.jpeg', aspect: '3 / 5' },
        { src: './assets/works/daangn-node/p01_img031_2467x4096.jpeg', aspect: '3 / 5' },
      ],
    },
    {
      cols: 3,
      items: [
        { src: './assets/works/daangn-node/p01_img001_1024x1024.jpeg', aspect: '1 / 1' },
        { src: './assets/works/daangn-node/p01_img021_714x774.jpeg', aspect: '1 / 1' },
        { src: './assets/works/daangn-node/p01_img011_576x1024.jpeg', aspect: '1 / 1' },
      ],
    },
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

  const video = project.embeddedDeliverables?.video;
  const cleanTitle = getSimpleTitle(project);
  const storyRows = STORYTELLING_LAYOUTS[project.slug];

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

          {video?.filePath && (
            <div className="jjs-detail-plate">
              <video
                controls
                playsInline
                preload="metadata"
                poster={video.posterUrl || undefined}
                className="jjs-detail-video"
              >
                <source src={video.filePath} type="video/mp4" />
              </video>
            </div>
          )}

          {storyRows ? (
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
          ) : (
            <div className="jjs-detail-stream">
              {project.gallery.map((item) => {
                if (item.mediaType === 'before_after' && item.beforeUrl && item.afterUrl) {
                  return (
                    <figure key={item.id} className="jjs-detail-plate">
                      <BeforeAfterSlider
                        title={item.title || cleanTitle}
                        beforeUrl={item.beforeUrl}
                        afterUrl={item.afterUrl}
                        requiresLightPaperMat={item.requiresLightPaperMat}
                      />
                    </figure>
                  );
                }
                if (!item.url) return null;
                const lightMat =
                  item.requiresLightPaperMat || isLightPaperDiagram(item.url);

                return (
                  <figure key={item.id} className="jjs-detail-plate">
                    <button
                      type="button"
                      className={`jjs-detail-img-btn ${lightMat ? 'is-paper-mat' : ''}`}
                      onClick={() =>
                        onOpenLightbox({
                          src: item.url!,
                          title: item.title || cleanTitle,
                          isPaperDiagram: lightMat,
                        })
                      }
                    >
                      <img src={item.url} alt={item.title || cleanTitle} loading="lazy" />
                    </button>
                  </figure>
                );
              })}
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
