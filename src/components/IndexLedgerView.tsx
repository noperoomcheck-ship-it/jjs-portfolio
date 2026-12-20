import { useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';
import { getCategoryLabel } from './WorkCard';

interface IndexLedgerViewProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

/**
 * Clean Pretendard Horizontal Hairline Index Ledger with borderless floating plate preview.
 */
export function IndexLedgerView({
  projects,
  categories,
  onOpen,
}: IndexLedgerViewProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(
    projects[0]?.slug ?? null
  );

  const previewProject =
    projects.find((p) => p.slug === hoveredSlug) ?? projects[0] ?? null;

  return (
    <div className="index-ledger-layout">
      <div className="index-ledger-rows" role="list">
        <div className="index-ledger-head">
          <span>No.</span>
          <span>Project</span>
          <span>Category</span>
          <span>Tools / Status</span>
          <span>Open</span>
        </div>

        {projects.map((project) => {
          const catLabel = getCategoryLabel(categories, project.categoryId);
          const isFocused = previewProject?.slug === project.slug;
          const stageText =
            project.slotState === 'in_progress'
              ? '진행 중'
              : project.slotState === 'coming_folder'
              ? '자료 준비 중'
              : project.slotState === 'forthcoming'
              ? 'Forthcoming'
              : project.period.endDate;

          return (
            <button
              key={project.id}
              type="button"
              role="listitem"
              className={`index-ledger-row ${isFocused ? 'is-focused' : ''}`}
              data-cursor={project.slotState === 'forthcoming' ? 'Locked' : 'View ↗'}
              onMouseEnter={() => setHoveredSlug(project.slug)}
              onFocus={() => setHoveredSlug(project.slug)}
              onClick={(e) => onOpen(project.slug, e.currentTarget)}
            >
              <span className="coord-num">{project.indexNumber}</span>
              <span className="index-row-title">
                <strong>{project.title}</strong>
                {project.subtitle && <small>{project.subtitle}</small>}
              </span>
              <span className="index-row-meta">{catLabel}</span>
              <span className="index-row-meta">
                {project.overview.toolsUsed.slice(0, 3).join(' · ') || stageText}
              </span>
              <span className="index-row-action">
                {project.slotState === 'in_progress'
                  ? '진행 중 →'
                  : project.slotState === 'forthcoming'
                  ? 'Forthcoming'
                  : 'View ↗'}
              </span>
            </button>
          );
        })}
      </div>

      {previewProject && (
        <aside className="index-preview-pane" aria-label="도판 미리보기">
          <div
            className={`ledger-preview-box ${
              isLightPaperDiagram(
                previewProject.coverMedia.thumbnailUrl,
                previewProject.coverMedia.requiresLightPaperMat
              )
                ? 'svg-paper-mat'
                : ''
            }`}
          >
            {previewProject.isPlaceholderSlot ? (
              <DraftingPlatePlaceholder
                indexNumber={previewProject.indexNumber}
                label={
                  previewProject.slotState === 'coming_folder'
                    ? '기념관 설계'
                    : `Archive Slot ${previewProject.indexNumber}`
                }
                subLabel={
                  previewProject.slotState === 'coming_folder'
                    ? '자료 준비 중'
                    : 'Forthcoming'
                }
                variant={
                  previewProject.slotState === 'coming_folder'
                    ? 'coming_folder'
                    : 'forthcoming'
                }
              />
            ) : (
              <img
                src={previewProject.coverMedia.thumbnailUrl}
                alt={previewProject.coverMedia.alt || previewProject.title}
              />
            )}
          </div>
          <div className="ledger-preview-caption">
            <strong>{previewProject.title}</strong>
            <p>{previewProject.oneLiner}</p>
          </div>
        </aside>
      )}
    </div>
  );
}
