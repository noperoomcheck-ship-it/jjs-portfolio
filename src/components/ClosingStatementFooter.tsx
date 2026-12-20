interface ClosingStatementFooterProps {
  statement: string;
  brandLabel: string;
  designerName: string;
  email?: string;
  instagramUrl?: string;
  isEditing?: boolean;
  onToggleEdit?: () => void;
  onCopyEmail: () => void;
  onOpenAbout: () => void;
  onScrollTop: () => void;
}

/**
 * Cargo-style Quiet Minimal Footer:
 * Strictly email · Instagram · © Jinseok Jeong aligned to the left axis.
 */
export function ClosingStatementFooter({
  statement,
  brandLabel,
  designerName,
  email,
  instagramUrl,
  isEditing,
  onToggleEdit,
  onCopyEmail,
  onOpenAbout,
  onScrollTop,
}: ClosingStatementFooterProps) {
  void statement;
  void brandLabel;
  void designerName;
  void isEditing;
  void onToggleEdit;
  void onOpenAbout;
  void onScrollTop;

  return (
    <footer id="contact" className="jt-closing-section is-cargo-footer">
      <div className="jt-cargo-footer-row no-print">
        {email && (
          <button type="button" className="jt-cargo-footer-link" onClick={onCopyEmail}>
            {email}
          </button>
        )}
        {instagramUrl && (
          <a
            className="jt-cargo-footer-link"
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        )}
        <span className="jt-cargo-footer-copy">© Jinseok Jeong</span>
      </div>
    </footer>
  );
}
