interface StudioHeaderProps {
  brandLabel?: string;
  isScrolled: boolean;
  overDarkImage?: boolean;
  onScrollTop: () => void;
  onJumpWorks: () => void;
  onOpenAbout: () => void;
  onJumpContact: () => void;
}

/**
 * Cargo-style Top-Left Vertical Navigation:
 * Jinseok Jeong above Works / About / Contact in quiet 12px type.
 */
export function StudioHeader({
  brandLabel,
  isScrolled,
  overDarkImage = false,
  onScrollTop,
  onJumpWorks,
  onOpenAbout,
  onJumpContact,
}: StudioHeaderProps) {
  void brandLabel;
  return (
    <header
      className={`jt-header is-cargo-left ${isScrolled ? 'is-scrolled' : ''} ${
        overDarkImage ? 'is-over-dark' : ''
      }`}
    >
      <div className="jt-cargo-stack">
        <button
          type="button"
          className="jt-cargo-brand"
          onClick={onScrollTop}
          aria-label="맨 위로 이동"
        >
          Jinseok Jeong
        </button>

        <nav className="jt-cargo-nav no-print" aria-label="주요 메뉴">
          <button type="button" className="jt-cargo-link" onClick={onJumpWorks}>
            Works
          </button>
          <button type="button" className="jt-cargo-link" onClick={onOpenAbout}>
            About
          </button>
          <button type="button" className="jt-cargo-link" onClick={onJumpContact}>
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
