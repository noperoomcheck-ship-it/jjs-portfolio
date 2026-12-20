import { useState } from 'react';
import { isLightPaperDiagram } from '../utils/media';

interface BeforeAfterSliderProps {
  title: string;
  beforeUrl: string;
  afterUrl: string;
  requiresLightPaperMat?: boolean;
}

export function BeforeAfterSlider({
  title,
  beforeUrl,
  afterUrl,
  requiresLightPaperMat = false,
}: BeforeAfterSliderProps) {
  const [pos, setPos] = useState<number>(50);
  const usePaperMat =
    requiresLightPaperMat ||
    isLightPaperDiagram(beforeUrl) ||
    isLightPaperDiagram(afterUrl);

  return (
    <div
      className={`ba-slider ${usePaperMat ? 'is-paper-diagram' : ''}`}
      role="region"
      aria-label={`${title} 전후 비교`}
    >
      <img src={beforeUrl} alt={`${title} Before`} />
      <div
        className={`ba-after-wrap ${usePaperMat ? 'is-paper-diagram' : ''}`}
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        <img src={afterUrl} alt={`${title} After`} />
      </div>
      <span className="ba-badge ba-badge-before">BEFORE</span>
      <span className="ba-badge ba-badge-after">AFTER</span>
      <div className="ba-divider" style={{ left: `${pos}%` }} />
      <div className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true">
        ↔ {pos}%
      </div>
      <input
        className="ba-range"
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`${title} 전후 비교 위치 (%)`}
      />
    </div>
  );
}
