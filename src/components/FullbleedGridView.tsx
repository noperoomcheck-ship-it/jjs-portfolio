import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';
import { getCategoryLabel } from './WorkCard';

interface FullbleedGridViewProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  previewHoverSlug?: string | null;
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

/**
 * Griflan Dark Stage Editorial Grid embedded inside the 16px #191718 Hero Frame.
 * Applies .svg-paper-mat backing on transparent B&W diagrams so black linework stays legible.
 */
export function FullbleedGridView({
  projects,
  categories,
  previewHoverSlug = null,
  onOpen,
}: FullbleedGridViewProps) {
  return (
    <div className="editorial-grid-stage">
      <div className="spatial-perspective-plane" aria-hidden="true" />
      <div className="spatial-canvas-gridlines" aria-hidden="true" />

      <div
        className="editorial-grid-list"
        role="list"
        aria-label="작업 아카이브 그리드 스테이지"
      >
        {projects.map((proj) => {
          const isDemoHighlight = previewHoverSlug === proj.slug;
          const catLabel = getCategoryLabel(categories, proj.categoryId);
          const needsPaperMat = isLightPaperDiagram(
            proj.coverMedia.thumbnailUrl,
            proj.coverMedia.requiresLightPaperMat
          );
          const statusSub =
            proj.slotState === 'in_progress'
              ? '진행 중'
              : proj.slotState === 'coming_folder'
                ? '자료 준비 중'
                : proj.slotState === 'forthcoming'
                  ? 'Forthcoming'
                  : proj.period.endDate || 'Archive';

          return (
            <button
              key={proj.id}
              type="button"
              role="listitem"
              className={`editorial-grid-item ${isDemoHighlight ? 'is-hovered-demo' : ''}`}
              data-cursor={proj.slotState === 'forthcoming' ? 'Slot' : 'View ↗'}
              onClick={(e) => onOpen(proj.slug, e.currentTarget)}
            >
              <div
                className={`plate-frame editorial-grid-plate ${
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
                        ? '자료 준비 중'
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

              <div className="editorial-grid-meta">
                <div className="editorial-grid-title-row">
                  <span className="editorial-grid-title">
                    {proj.indexNumber} · {proj.title}
                  </span>
                  <span className="editorial-grid-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div className="editorial-grid-sub">
                  {catLabel} · {statusSub}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
