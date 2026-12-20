import { useEffect, useRef, useState } from 'react';

const COLS = 12;
const ROWS = 3;
const TILES = Array.from({ length: COLS * ROWS }, (_, index) => {
  const row = Math.floor(index / COLS);
  const col = index % COLS;
  const delayMs = (col * 36 + row * 70) % 400;
  const toneIndex = (col * 3 + row * 5) % 4;
  return { index, delayMs, toneIndex };
});

interface MosaicTransitionBandProps {
  id?: string;
}

/**
 * Architectural Shutter Transition Band (Black · Deep Forest Green · White):
 * Sharp geometric tiles sweep open on scroll without soft decorative clutter.
 */
export function MosaicTransitionBand({ id }: MosaicTransitionBandProps) {
  const bandRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.92) {
            setRevealed(false);
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={bandRef}
      className={`jt-mosaic-band ${revealed ? 'is-revealed' : ''}`}
      aria-hidden="true"
    >
      <div className="jt-mosaic-grid">
        {TILES.map((tile) => (
          <span
            key={tile.index}
            className={`jt-mosaic-cell tone-${tile.toneIndex}`}
            style={{ transitionDelay: `${tile.delayMs}ms` }}
          />
        ))}
      </div>
    </div>
  );
}
