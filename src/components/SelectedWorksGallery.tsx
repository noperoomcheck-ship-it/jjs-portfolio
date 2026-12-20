import { useMemo } from 'react';
import type { ProjectItem } from '../types/portfolio';

const PRIMARY_ORDER = [
  'memorial-hall-gacheon',
  'flaneur-vinyl-complex',
  'daangn-node-pavilion',
];

function formatShortTitle(project: ProjectItem): string {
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
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
        <line x1="3" y1="14" x2="21" y2="14" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (key.includes('flaneur')) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  if (key.includes('daangn')) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 19 C4 9, 20 9, 20 19" stroke="currentColor" strokeWidth="1.2" />
        <line x1="4" y1="19" x2="20" y2="19" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" stroke="currentColor" strokeWidth="1.2" />
      <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.2" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

interface SelectedWorksGalleryProps {
  projects: ProjectItem[];
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
  onOpenAbout: () => void;
}

/**
 * Cargo-style Left-Aligned Static Index:
 * - Aligned to the exact left vertical axis of the top-left menu.
 * - Strictly 16px 1px-stroke geometric glyph + Title (zero arrows, zero subtitles).
 */
export function SelectedWorksGallery({
  projects,
  onOpen,
  onOpenAbout,
}: SelectedWorksGalleryProps) {
  void onOpenAbout;

  const { selectedWorks, urbanResearch } = useMemo(() => {
    const primary: ProjectItem[] = [];
    for (const slug of PRIMARY_ORDER) {
      const found = projects.find((p) => p.slug === slug);
      if (found) primary.push(found);
    }
    const research = projects.filter(
      (p) => p.slug.includes('sangdaewon') || p.categoryId === 'p-semester'
    );
    return { selectedWorks: primary, urbanResearch: research };
  }, [projects]);

  const renderStaticRow = (project: ProjectItem) => (
    <div key={project.slug} className="jt-geo-item">
      <button
        type="button"
        className="jt-geo-trigger"
        onClick={(e) => onOpen(project.slug, e.currentTarget)}
      >
        <span className="jt-geo-glyph">
          <ProjectGeometryGlyph slug={project.slug} />
        </span>
        <span className="jt-geo-title">{formatShortTitle(project)}</span>
      </button>
    </div>
  );

  return (
    <section
      id="works"
      className="jt-works-section jt-works-stage-separated"
      aria-label="Selected Works"
    >
      <div className="jt-geo-static-wrap">
        <div className="jt-geo-list">
          {selectedWorks.map(renderStaticRow)}

          {urbanResearch.length > 0 && (
            <div className="jt-geo-separated">
              {urbanResearch.map(renderStaticRow)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
