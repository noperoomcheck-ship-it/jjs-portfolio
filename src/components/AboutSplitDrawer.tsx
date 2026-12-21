import { useEffect, useRef } from 'react';
import type { PortfolioData } from '../types/portfolio';

interface AboutSplitDrawerProps {
  isOpen: boolean;
  portfolio: PortfolioData;
  onClose: () => void;
  onCopyEmail: () => void;
  onJumpWorks: () => void;
}

/**
 * Griflan Labs inspired Borderless Left-Split About Drawer.
 * Zero rectangular borders; uses clean Pretendard typography and horizontal hairlines only.
 */
export function AboutSplitDrawer({
  isOpen,
  portfolio,
  onClose,
  onCopyEmail,
  onJumpWorks,
}: AboutSplitDrawerProps) {
  const panelRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus({ preventScroll: true });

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

  const { owner, resume } = portfolio;
  const email = owner.contactAndLinks.email;

  return (
    <div
      className="split-backdrop-left no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-split-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside ref={panelRef} tabIndex={-1} style={{ outline: 'none' }} className="split-panel-left">
        <div className="drawer-topbar">
          <div className="drawer-kicker">About · Practice</div>
          <div className="topbar-text-controls">
            <button
              type="button"
              className="text-action-link text-action-signal"
              data-cursor="Close"
              onClick={onClose}
            >
              × Close
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <div className="about-identity-head">
            <div className="about-brand-line">
              {owner.englishName || owner.name} · J.J.S.
            </div>
            <h2 id="about-split-title" className="drawer-title">
              {owner.headlineRole}
            </h2>
          </div>

          <p className="hero-lead" style={{ marginTop: 0 }}>
            {owner.aboutFull || owner.aboutShort}
          </p>

          <section>
            <div className="drawer-section-kicker">Education &amp; Practice</div>
            <div className="ledger-table">
              {resume.education.map((edu, i) => (
                <div key={`edu-${i}`} className="ledger-row">
                  <div className="ledger-key">{edu.period}</div>
                  <div className="ledger-val">
                    <strong>
                      {edu.school} — {edu.major}
                    </strong>
                    {edu.note && <div className="ledger-sub">{edu.note}</div>}
                  </div>
                </div>
              ))}
              {resume.experiences.map((exp, i) => (
                <div key={`exp-${i}`} className="ledger-row">
                  <div className="ledger-key">{exp.period}</div>
                  <div className="ledger-val">
                    <strong>{exp.title}</strong>
                    {exp.description && (
                      <div className="ledger-sub">{exp.description}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {resume.awardsAndCertifications.length > 0 && (
            <section>
              <div className="drawer-section-kicker">Awards</div>
              <div className="ledger-table">
                {resume.awardsAndCertifications.map((award, i) => (
                  <div key={`award-${i}`} className="ledger-row">
                    <div className="ledger-key">{award.date}</div>
                    <div className="ledger-val">
                      <strong>{award.title}</strong>
                      {(award.issuer || award.note) && (
                        <div className="ledger-sub">
                          {[award.issuer, award.note].filter(Boolean).join(' · ')}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <div className="drawer-section-kicker">Tools &amp; Expansion</div>
            <div className="ledger-table">
              {resume.skills.map((group) => (
                <div key={group.category} className="ledger-row">
                  <div className="ledger-key">{group.category}</div>
                  <div className="ledger-val">
                    {group.items.map((item) => item.name).join(' · ')}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="about-footer-links">
            {email && (
              <button
                type="button"
                className="text-action-link text-action-signal"
                data-cursor="Copy"
                onClick={onCopyEmail}
              >
                Copy Email ({email})
              </button>
            )}
            <button
              type="button"
              className="text-action-link"
              data-cursor="Archive"
              onClick={() => {
                onClose();
                onJumpWorks();
              }}
            >
              Back to Spatial Archive →
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
