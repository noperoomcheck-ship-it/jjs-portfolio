import { useEffect, useState } from 'react';

type MinimapSectionId = 'hero' | 'works' | 'contact';

interface MinimapBlock {
  id: MinimapSectionId;
  code: string;
  label: string;
  weight: number;
  subTicks?: number;
}

const MINIMAP_BLOCKS: MinimapBlock[] = [
  { id: 'hero', code: '00', label: 'Hero', weight: 2 },
  { id: 'works', code: '01–04', label: 'Works', weight: 4, subTicks: 4 },
  { id: 'contact', code: '05', label: 'About / Footer', weight: 1.5 },
];

interface DatumRulerProps {
  onJumpSection?: (id: string) => void;
}

export function DatumRuler({ onJumpSection }: DatumRulerProps) {
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeSection, setActiveSection] = useState<MinimapSectionId>('hero');

  useEffect(() => {
    let raf = 0;

    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollRatio(ratio);

      const threshold = window.innerHeight * 0.45;
      const contactTop =
        document.getElementById('contact')?.getBoundingClientRect().top ?? Infinity;
      const worksTop =
        document.getElementById('works')?.getBoundingClientRect().top ?? Infinity;

      if (contactTop <= threshold) {
        setActiveSection('contact');
      } else if (worksTop <= threshold) {
        setActiveSection('works');
      } else {
        setActiveSection('hero');
      }
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const jumpTo = (id: MinimapSectionId) => {
    if (onJumpSection) {
      onJumpSection(id === 'hero' ? '' : id);
      return;
    }
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside className="jt-minimap-hud no-print" aria-label="Viewport Minimap HUD">
      <div className="jt-minimap-header">
        <span className="jt-minimap-title">MAP</span>
        <span className="jt-minimap-pct">{Math.round(scrollRatio * 100)}%</span>
      </div>

      <div className="jt-minimap-track">
        <div
          className="jt-minimap-indicator"
          style={{ top: `${(scrollRatio * 100).toFixed(1)}%` }}
          aria-hidden="true"
        />

        {MINIMAP_BLOCKS.map((block) => {
          const isActive = activeSection === block.id;
          return (
            <button
              key={block.id}
              type="button"
              className={`jt-minimap-block ${isActive ? 'is-active' : ''}`}
              style={{ flexGrow: block.weight }}
              onClick={() => jumpTo(block.id)}
              aria-current={isActive ? 'location' : undefined}
              title={`${block.code} ${block.label}`}
            >
              <span className="jt-minimap-block-code">{block.code}</span>
              <span className="jt-minimap-block-label">{block.label}</span>
              {block.subTicks && (
                <span className="jt-minimap-subticks" aria-hidden="true">
                  {Array.from({ length: block.subTicks }).map((_, idx) => (
                    <span key={idx} className="jt-minimap-subtick" />
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
