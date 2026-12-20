import { useEffect, useRef, useState } from 'react';
import type { FeaturedSpotlightCopy } from '../types/portfolio';

const DEFAULT_SPOTLIGHT: FeaturedSpotlightCopy = {
  kicker: '',
  title: '0416 memorial',
  meta: '',
  description: '',
  primaryCta: '작품 보기 ↗',
  secondaryCta: 'Works ↓',
};

interface HeroApertureSequenceProps {
  creditLabel: string;
  spotlight?: FeaturedSpotlightCopy;
  memorialSlug: string;
  isCatAway: boolean;
  onOpenAbout: () => void;
  onJumpWorks: () => void;
  onOpenMemorial: (slug: string, el: HTMLElement | null) => void;
  onHeaderContrastChange: (overDarkImage: boolean) => void;
}

/**
 * D · 1px Horizon Line Opening:
 * - At rest (y=0): Pure #FFFFFF canvas with a single 1px horizontal horizon line in the center.
 * - On scroll: The 1px line splits into upper & lower boundary hairlines as the center opens
 *   into the full-bleed 0416 memorial lake horizon.
 */
export function HeroApertureSequence({
  creditLabel,
  spotlight = DEFAULT_SPOTLIGHT,
  memorialSlug,
  isCatAway,
  onOpenAbout,
  onJumpWorks,
  onOpenMemorial,
  onHeaderContrastChange,
}: HeroApertureSequenceProps) {
  void creditLabel;
  void isCatAway;
  void onOpenAbout;

  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalTravel = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.max(0, Math.min(1, -rect.top / totalTravel));
      setProgress(raw);
      const portalRatio = Math.max(0, Math.min(1, raw / 0.76));
      const inHeroViewport = rect.bottom > 90;
      onHeaderContrastChange(inHeroViewport && portalRatio > 0.38);
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    onHeaderContrastChange(false);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      onHeaderContrastChange(false);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [onHeaderContrastChange]);

  const portalT = Math.max(0, Math.min(1, progress / 0.76));
  const eased =
    portalT < 0.5
      ? 2 * portalT * portalT
      : 1 - Math.pow(-2 * portalT + 2, 2) / 2;

  const vInset = Math.max(0, (1 - eased) * 50);
  const hInset = Math.max(0, Math.pow(1 - eased, 1.35) * 44);
  const splitShiftVh = eased * 44;
  const lineOpacity = Math.max(0, 1 - eased * 1.45);
  const isPortalInteractive = eased > 0.35;
  const imgScale = 1.04 - eased * 0.04;
  const copyReveal = Math.max(0, Math.min(1, (eased - 0.35) / 0.42));

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="jt-aperture-sequence"
      aria-label="Horizon Line & 0416 Memorial Reveal"
    >
      <div className="jt-aperture-sticky">
        {/* Layer 1: Pure White Opening — Single 1px Horizon Line splitting vertically */}
        <div className="jt-aperture-white-layer">
          <div className="jjs-horizon-stage" aria-hidden="true">
            <span
              className="jjs-horizon-line is-upper"
              style={{
                transform: `translateY(-${splitShiftVh}vh)`,
                opacity: lineOpacity,
              }}
            />
            <span
              className="jjs-horizon-line is-lower"
              style={{
                transform: `translateY(${splitShiftVh}vh)`,
                opacity: lineOpacity,
              }}
            />
          </div>
        </div>

        {/* Layer 2: Full-Bleed Crisp 0416 Memorial */}
        <div
          className={`jt-aperture-portal-layer ${
            isPortalInteractive ? 'is-interactive' : ''
          }`}
          style={{
            clipPath: `inset(${vInset.toFixed(2)}% ${hInset.toFixed(2)}% ${vInset.toFixed(2)}% ${hInset.toFixed(2)}%)`,
          }}
        >
          <div className="jt-aperture-spread is-panoramic">
            <figure className="jt-aperture-plate-wrap">
              <div className="jt-aperture-plate-frame">
                <img
                  src={spotlight.imageUrl || './assets/works/memorial-hall/main-chairs-lake.jpg'}
                  alt={`${spotlight.title} — 대표 공간 컷`}
                  className="jt-aperture-photo is-crisp"
                  style={{ transform: `scale(${imgScale.toFixed(4)})` }}
                />
                <div
                  className="jt-aperture-editorial is-overlay-white no-print"
                  style={{
                    opacity: copyReveal,
                    transform: `translateY(${((1 - copyReveal) * 14).toFixed(2)}px)`,
                  }}
                >
                  <h2 className="jt-aperture-title">{spotlight.title}</h2>
                  <div className="jt-aperture-caption-actions">
                    <button
                      type="button"
                      className="jt-aperture-btn is-primary"
                      onClick={(e) => onOpenMemorial(memorialSlug, e.currentTarget)}
                    >
                      {spotlight.primaryCta}
                    </button>
                    <button
                      type="button"
                      className="jt-aperture-btn is-muted"
                      onClick={onJumpWorks}
                    >
                      {spotlight.secondaryCta}
                    </button>
                  </div>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
