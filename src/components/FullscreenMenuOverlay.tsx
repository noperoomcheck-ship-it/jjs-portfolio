import { useEffect, useRef, useState } from 'react';
import type { ArchiveViewMode, PortfolioData, ThemeId } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';

interface FullscreenMenuOverlayProps {
  isOpen: boolean;
  portfolio: PortfolioData;
  activeTheme: ThemeId;
  themeOptions: Array<{ id: ThemeId; label: string }>;
  archiveView: ArchiveViewMode;
  onClose: () => void;
  onSelectProject: (slug: string) => void;
  onJumpSection: (id: string) => void;
  onOpenAbout: () => void;
  onSelectTheme: (theme: ThemeId) => void;
  onSelectArchiveView: (view: ArchiveViewMode) => void;
  onPrintA4: () => void;
  onCopyEmail: () => void;
}

/**
 * Borderless LPAS-Inspired Fullscreen 3-Column Index Overlay (Pretendard Clean Sans).
 */
export function FullscreenMenuOverlay({
  isOpen,
  portfolio,
  activeTheme,
  themeOptions,
  archiveView,
  onClose,
  onSelectProject,
  onJumpSection,
  onOpenAbout,
  onSelectTheme,
  onSelectArchiveView,
  onPrintA4,
  onCopyEmail,
}: FullscreenMenuOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const sortedProjects = portfolio.projects
    .filter((p) => p.isPublished !== false)
    .slice()
    .sort((a, b) => a.order - b.order);

  const [hoveredId, setHoveredId] = useState<string>(sortedProjects[0]?.id ?? '');

  useEffect(() => {
    if (!isOpen) return;
    overlayRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const { owner, resume, siteConfig } = portfolio;
  const previewProject =
    sortedProjects.find((p) => p.id === hoveredId) ?? sortedProjects[0];
  const skillsLine = resume.skills
    .flatMap((g) => g.items.map((i) => i.name))
    .join(' · ');

  return (
    <div
      ref={overlayRef}
      tabIndex={-1}
      style={{ outline: 'none' }}
      className="menu-overlay no-print"
      role="dialog"
      aria-modal="true"
      aria-label="전체 작업 색인 및 프로필"
    >
      <div className="container menu-overlay-inner">
        <header className="menu-overlay-topbar">
          <div className="brand-mark">
            <span>
              {owner.avatar.fallbackInitials}{' '}
              <em className="brand-atelier">Atelier</em>
            </span>
          </div>

          <div className="menu-overlay-topbar-right">
            <span className="drawer-kicker">Esc to close</span>
            <button
              type="button"
              className="text-action-link text-action-signal"
              data-cursor="Close"
              onClick={onClose}
            >
              × Close Menu
            </button>
          </div>
        </header>

        <div className="menu-overlay-grid">
          <section className="menu-col menu-col-index" aria-label="작업 목록 색인">
            <div className="drawer-section-kicker">Index (01–06)</div>
            <ul className="menu-work-list">
              {sortedProjects.map((proj) => {
                const isSelected = previewProject?.id === proj.id;
                const badge =
                  proj.slotState === 'in_progress'
                    ? '진행 중'
                    : proj.slotState === 'coming_folder'
                      ? '준비 중'
                      : proj.slotState === 'forthcoming'
                        ? 'Forthcoming'
                        : 'Archive';
                return (
                  <li key={proj.id}>
                    <button
                      type="button"
                      className={`menu-work-row ${isSelected ? 'is-active' : ''}`}
                      data-cursor="View ↗"
                      onMouseEnter={() => setHoveredId(proj.id)}
                      onFocus={() => setHoveredId(proj.id)}
                      onClick={() => {
                        onClose();
                        onSelectProject(proj.slug);
                      }}
                    >
                      <span className="coord-num">{proj.indexNumber}</span>
                      <span className="menu-work-title">{proj.title}</span>
                      <span
                        className={`menu-work-status ${
                          proj.slotState === 'in_progress' ? 'menu-work-accent' : ''
                        }`}
                      >
                        {badge} ↗
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="menu-col menu-col-about" aria-label="디자이너 약력">
            <div className="drawer-section-kicker">Practice &amp; Contact</div>
            <div className="menu-about-block">
              <h2 className="menu-about-role">{owner.headlineRole}</h2>
              <p className="menu-about-copy">{owner.aboutFull}</p>
            </div>

            <div className="ledger-table">
              <div className="ledger-row">
                <div className="ledger-key">Education</div>
                <div className="ledger-val">
                  {resume.education[0]?.school || '가천대학교'}
                </div>
              </div>
              <div className="ledger-row">
                <div className="ledger-key">Tools</div>
                <div className="ledger-val">{skillsLine}</div>
              </div>
              <div className="ledger-row">
                <div className="ledger-key">Email</div>
                <div className="ledger-val">
                  {owner.contactAndLinks.email || 'studio@archive.local'}
                </div>
              </div>
            </div>

            <div className="menu-jump-actions">
              <button
                type="button"
                className="text-action-link"
                onClick={() => {
                  onClose();
                  onJumpSection('works');
                }}
              >
                Spatial Stage
              </button>
              <button
                type="button"
                className="text-action-link"
                onClick={() => {
                  onClose();
                  onOpenAbout();
                }}
              >
                About Drawer ↗
              </button>
              <button
                type="button"
                className="text-action-link"
                onClick={onCopyEmail}
              >
                Copy Email
              </button>
            </div>
          </section>

          <aside className="menu-col menu-col-controls" aria-label="미리보기 및 설정">
            <div className="drawer-section-kicker">Preview &amp; Display</div>
            {previewProject && (
              <div className="menu-preview-card">
                <div
                  className={`menu-preview-plate ${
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
                      alt={previewProject.coverMedia.alt}
                    />
                  )}
                </div>
                <div className="menu-preview-meta">
                  <strong>{previewProject.title}</strong>
                  <p>{previewProject.oneLiner}</p>
                </div>
              </div>
            )}

            <div className="menu-control-group">
              <div className="drawer-section-kicker">Tone</div>
              <div className="topbar-text-controls">
                {themeOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`text-action-link ${
                      activeTheme === opt.id ? 'is-active' : ''
                    }`}
                    aria-pressed={activeTheme === opt.id}
                    onClick={() => onSelectTheme(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="menu-control-group">
              <div className="drawer-section-kicker">View Mode &amp; Print</div>
              <div className="menu-jump-actions">
                {(['canvas', 'ring', 'fullbleed', 'chamfer', 'ledger'] as ArchiveViewMode[]).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      className={`text-action-link ${
                        archiveView === mode ? 'is-active' : ''
                      }`}
                      onClick={() => {
                        onSelectArchiveView(mode);
                        onClose();
                        onJumpSection('works');
                      }}
                    >
                      {mode.toUpperCase()}
                    </button>
                  )
                )}
                {siteConfig.features.enablePdfPrint && (
                  <button
                    type="button"
                    className="text-action-link text-action-signal"
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => onPrintA4(), 80);
                    }}
                  >
                    Print A4 PDF ↗
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
