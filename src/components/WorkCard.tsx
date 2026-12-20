import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';

interface WorkCardProps {
  project: ProjectItem;
  categories: ProjectCategory[];
  layoutVariant: 'lead' | 'companion' | 'standard' | 'solo';
  chamfer?: boolean;
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

export function getCategoryLabel(
  categories: ProjectCategory[],
  categoryId: string
): string {
  const found = categories.find((c) => c.id === categoryId);
  return found ? found.label : categoryId;
}

function getQuietStatus(project: ProjectItem): string {
  switch (project.slotState) {
    case 'in_progress':
      return '진행 중';
    case 'coming_folder':
      return '자료 준비 중';
    case 'forthcoming':
      return 'Forthcoming';
    default:
      return project.period.endDate || 'Archive';
  }
}

/**
 * Borderless v3 Specimen Card: zero rectangular borders, clean Pretendard 1-line title + category.
 */
export function WorkCard({
  project,
  categories,
  layoutVariant,
  chamfer = false,
  onOpen,
}: WorkCardProps) {
  const catLabel = getCategoryLabel(categories, project.categoryId);
  const quietStatus = getQuietStatus(project);

  const variantClass =
    layoutVariant === 'lead'
      ? 'is-lead'
      : layoutVariant === 'companion'
      ? 'is-companion'
      : layoutVariant === 'solo'
      ? 'is-solo'
      : '';

  return (
    <article className={`specimen-item ${variantClass}`}>
      <button
        type="button"
        className="specimen-trigger"
        data-cursor={project.slotState === 'forthcoming' ? 'Locked' : 'View ↗'}
        onClick={(e) => onOpen(project.slug, e.currentTarget)}
        aria-label={`${project.title} 상세 보기`}
      >
        <div
          className={`plate-frame ${chamfer ? 'plate-chamfer' : ''} ${
            isLightPaperDiagram(
              project.coverMedia.thumbnailUrl,
              project.coverMedia.requiresLightPaperMat
            )
              ? 'svg-paper-mat'
              : ''
          }`}
        >
          {project.isPlaceholderSlot ? (
            <DraftingPlatePlaceholder
              indexNumber={project.indexNumber}
              label={
                project.slotState === 'coming_folder'
                  ? '기념관 설계'
                  : `Archive Slot ${project.indexNumber}`
              }
              subLabel={
                project.slotState === 'coming_folder'
                  ? '자료 준비 중'
                  : 'Forthcoming'
              }
              variant={
                project.slotState === 'coming_folder'
                  ? 'coming_folder'
                  : 'forthcoming'
              }
            />
          ) : (
            <img
              src={project.coverMedia.thumbnailUrl}
              alt={project.coverMedia.alt || project.title}
              loading="lazy"
            />
          )}
        </div>

        <div className="specimen-caption-minimal">
          <h3 className="specimen-title-clean">{project.title}</h3>
          <span className="specimen-sub-clean">
            {project.indexNumber} · {catLabel} · {quietStatus}
          </span>
        </div>
      </button>
    </article>
  );
}
