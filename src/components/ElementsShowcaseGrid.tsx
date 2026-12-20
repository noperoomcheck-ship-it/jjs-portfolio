import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';
import { getCategoryLabel } from './WorkCard';

interface ElementsShowcaseGridProps {
  eyebrow: string;
  heading: string;
  projects: ProjectItem[];
  categories: ProjectCategory[];
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

/**
 * Awwwards 02_elements_2col section inside the #E9E9E9 showcase band.
 * Two-column borderless layout of 16px-rounded #191718 showcase plates with
 * subtle top-left pill labels and underlined link captions underneath.
 */
export function ElementsShowcaseGrid({
  eyebrow,
  heading,
  projects,
  categories,
  onOpen,
}: ElementsShowcaseGridProps) {
  const featured = projects.filter((p) => p.isFeatured).slice(0, 4);
  if (featured.length === 0) return null;

  return (
    <section className="aw-elements-section" id="elements" aria-label="선정 대표 작업 하이라이트">
      <div className="aw-container">
        <div className="aw-section-intro">
          <div className="aw-eyebrow">{eyebrow}</div>
          <h2 className="aw-heading-lg">{heading}</h2>
        </div>

        <div className="aw-elements-grid">
          {featured.map((proj) => {
            const catLabel = getCategoryLabel(categories, proj.categoryId);
            const tagLabel = proj.elementTag || `${proj.indexNumber} ARCHIVE`;
            const needsPaperMat = isLightPaperDiagram(
              proj.coverMedia.thumbnailUrl,
              proj.coverMedia.requiresLightPaperMat
            );

            return (
              <article key={proj.id} className="aw-element-card">
                <button
                  type="button"
                  className="aw-element-trigger"
                  data-cursor="Open ↗"
                  onClick={(e) => onOpen(proj.slug, e.currentTarget)}
                  aria-label={`${proj.title} 상세 보기`}
                >
                  <div className="aw-element-dark-plate">
                    <span className="aw-element-pill">{tagLabel}</span>
                    <div
                      className={`aw-element-inner-media ${
                        needsPaperMat ? 'svg-paper-mat' : ''
                      }`}
                    >
                      {proj.isPlaceholderSlot ? (
                        <DraftingPlatePlaceholder
                          indexNumber={proj.indexNumber}
                          label={
                            proj.slotState === 'coming_folder'
                              ? '기념관 설계'
                              : `Archive Slot ${proj.indexNumber}`
                          }
                          subLabel={
                            proj.slotState === 'coming_folder'
                              ? '가천대학교 폴더 연동 대기'
                              : 'Forthcoming'
                          }
                          variant={
                            proj.slotState === 'coming_folder'
                              ? 'coming_folder'
                              : 'forthcoming'
                          }
                        />
                      ) : (
                        <img
                          src={proj.coverMedia.thumbnailUrl}
                          alt={proj.coverMedia.alt || proj.title}
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>
                </button>

                <div className="aw-element-caption">
                  <strong className="aw-element-cap-code">{tagLabel}</strong>
                  <span className="aw-element-cap-from">from</span>
                  <button
                    type="button"
                    className="aw-underlined-link"
                    onClick={(e) => onOpen(proj.slug, e.currentTarget)}
                  >
                    {proj.title}
                  </button>
                  <span className="aw-element-cap-cat">· {catLabel}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
