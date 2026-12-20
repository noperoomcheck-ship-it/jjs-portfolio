import type { PortfolioData } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { getCategoryLabel } from './WorkCard';

interface PrintSummaryA4Props {
  portfolio: PortfolioData;
}

export function PrintSummaryA4({ portfolio }: PrintSummaryA4Props) {
  const { owner, resume, siteConfig, projects, meta } = portfolio;
  const orderedForPrint = projects
    .filter((p) => p.isPublished !== false)
    .slice()
    .sort((a, b) => a.indexNumber.localeCompare(b.indexNumber))
    .slice(0, 6);

  const allSkills = resume.skills
    .flatMap((g) => g.items.map((i) => i.name))
    .join(' · ');
  const eduLine = resume.education[0]
    ? `${resume.education[0].school} · ${resume.education[0].major} (${resume.education[0].period})`
    : '';

  return (
    <section
      className="print-only-summary"
      aria-label="A4 건축 모노그래프 요약 인쇄본"
    >
      <header className="print-header">
        <div className="print-header-left">
          <div className="print-monogram">{owner.avatar.fallbackInitials}</div>
          <div>
            <h1>{owner.name}</h1>
            <div className="print-header-sub">{owner.headlineRole}</div>
          </div>
        </div>
        <div className="print-header-meta">
          {owner.privacy.showEmail && owner.contactAndLinks.email && (
            <div>{owner.contactAndLinks.email}</div>
          )}
          {owner.contactAndLinks.location && (
            <div>{owner.contactAndLinks.location}</div>
          )}
        </div>
      </header>

      <div className="print-about-row">
        <div>
          <h2 className="print-section-label">DISCIPLINE &amp; POSITIONING</h2>
          <p>{owner.aboutShort}</p>
          {eduLine && (
            <p style={{ marginTop: '1.2mm', color: '#4a463f' }}>{eduLine}</p>
          )}
        </div>
        <div>
          <h2 className="print-section-label">CAD · 3D · VISUALIZATION STACK</h2>
          <p>{allSkills}</p>
        </div>
      </div>

      <div>
        <h2 className="print-section-label">
          MONOGRAPH INDEX ({orderedForPrint.length} SPECIMENS)
        </h2>
        <div className="print-works-grid">
          {orderedForPrint.map((project) => {
            const cat = getCategoryLabel(
              siteConfig.projectCategories,
              project.categoryId
            );
            const period = [project.period.startDate, project.period.endDate]
              .filter(Boolean)
              .join('–');

            return (
              <article key={project.id} className="print-work-item">
                <img
                  className={`print-work-thumb ${
                    isLightPaperDiagram(
                      project.coverMedia.thumbnailUrl,
                      project.coverMedia.requiresLightPaperMat
                    )
                      ? 'print-work-thumb-diagram'
                      : ''
                  }`}
                  src={project.coverMedia.thumbnailUrl}
                  alt={project.title}
                />
                <div>
                  <div className="print-work-meta">
                    {project.indexNumber} / {cat} · {period}
                  </div>
                  <h3 className="print-work-title">{project.title}</h3>
                  <p className="print-work-role">{project.collaboration.myRole}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <footer className="print-footer">
        <span>
          {owner.brandName || 'ARCHITECTURAL MONOGRAPH'} · {owner.name}
        </span>
        <span>UPDATED {meta.lastUpdated} · A4 SINGLE SHEET</span>
      </footer>
    </section>
  );
}
