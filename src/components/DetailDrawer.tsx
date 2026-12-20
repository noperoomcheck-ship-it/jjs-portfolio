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

/**
 * oftn-style 2-Column Fullscreen Project View:
 * - Left sticky column: Project list (switches active project directly).
 * - Right main column: Dense compact top description matching image width -> Photos -> Drawings.
 */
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

  const emb = project.embeddedDeliverables || {};
  const sketches = emb.sketchDiagrams || [];
  const video = emb.video;
  const cleanTitle = getSimpleTitle(project);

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
        {/* Left Sticky Column: Project Selector List */}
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

        {/* Right Content Column: Dense Top Description -> Images -> Drawings */}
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

          {/* Hierarchy 01: Images */}
          <div className="jjs-oftn-section">
            <div className="jjs-oftn-sec-head">01 · IMAGES</div>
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
          </div>

          {/* Hierarchy 02: Drawings (hidden when empty, e.g. P-실무) */}
          {sketches.length > 0 && (
            <div className="jjs-oftn-section">
              <div className="jjs-oftn-sec-head">02 · DRAWINGS</div>
              <div className="jjs-detail-stream">
                {sketches.map((sk) => {
                  const url = sk.svgPath || sk.pngPath;
                  if (!url) return null;
                  return (
                    <figure key={sk.id} className="jjs-detail-plate">
                      <button
                        type="button"
                        className="jjs-detail-img-btn is-paper-mat is-drawing"
                        onClick={() =>
                          onOpenLightbox({
                            src: url,
                            title: sk.title || cleanTitle,
                            isPaperDiagram: true,
                          })
                        }
                      >
                        <img src={url} alt={sk.title || cleanTitle} loading="lazy" />
                      </button>
                    </figure>
                  );
                })}
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
