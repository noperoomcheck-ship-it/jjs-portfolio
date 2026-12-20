import { useEffect, useRef, useState } from 'react';
import { isLightPaperDiagram } from '../utils/media';

export interface LightboxSlide {
  src: string;
  title: string;
  isPaperDiagram?: boolean;
}

export interface LightboxPayload {
  src: string;
  title: string;
  isPaperDiagram?: boolean;
  items?: LightboxSlide[];
  activeIndex?: number;
}

interface MediaLightboxProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

/**
 * CAD & Sketch Plate Lightbox with 1.0x–3.0x Mouse Wheel Zoom and Pointer Drag Panning.
 */
export function MediaLightbox({ item, onClose }: MediaLightboxProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [index, setIndex] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const draggingRef = useRef(false);
  const lastPtrRef = useRef({ x: 0, y: 0 });

  const slides: LightboxSlide[] =
    item?.items && item.items.length > 0
      ? item.items
      : item
        ? [{ src: item.src, title: item.title, isPaperDiagram: item.isPaperDiagram }]
        : [];
  const hasMultiple = slides.length > 1;
  const safeIndex =
    slides.length > 0 ? Math.max(0, Math.min(index, slides.length - 1)) : 0;
  const currentSlide = slides[safeIndex] ?? item;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    const nextIdx =
      item?.activeIndex !== undefined && slides.length > 0
        ? Math.max(0, Math.min(item.activeIndex, slides.length - 1))
        : 0;
    setIndex(nextIdx);
    if (item && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
  }, [item]);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [safeIndex]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (hasMultiple && e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setIndex((i) => (i - 1 + slides.length) % slides.length);
      } else if (hasMultiple && e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        setIndex((i) => (i + 1) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [item, hasMultiple, slides.length, onClose]);

  if (!item || !currentSlide) return null;

  const clampZoom = (z: number) =>
    Math.max(1, Math.min(3, Number(z.toFixed(2))));

  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <div>
            <strong
              id="lightbox-title"
              style={{ fontFamily: 'var(--pf-font-display)' }}
            >
              {currentSlide.title}
            </strong>
            <span className="mono-index" style={{ marginLeft: '0.85rem' }}>
              {hasMultiple ? `${safeIndex + 1} / ${slides.length} · ` : ''}
              CAD PAN-ZOOM · {Math.round(zoom * 100)}%{' '}
              {zoom > 1 ? '· DRAG TO PAN' : '· WHEEL TO ZOOM (1X–3X)'}
            </span>
          </div>

          <div className="topbar-text-controls">
            <button
              type="button"
              className="text-action-link"
              onClick={() => {
                const next = clampZoom(zoom - 0.35);
                setZoom(next);
                if (next <= 1) setPan({ x: 0, y: 0 });
              }}
            >
              −
            </button>
            <button
              type="button"
              className="text-action-link"
              onClick={() => setZoom((z) => clampZoom(z + 0.35))}
            >
              + Zoom
            </button>
            <button
              type="button"
              className="text-action-link"
              onClick={resetZoom}
            >
              Reset 1:1
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="text-action-link text-action-signal"
              onClick={onClose}
            >
              × Close
            </button>
          </div>
        </div>

        <div
          className={`lightbox-stage ${zoom > 1 ? 'is-pannable' : ''} ${
            isLightPaperDiagram(currentSlide.src, currentSlide.isPaperDiagram)
              ? 'svg-paper-mat'
              : ''
          }`}
          data-cursor={zoom > 1 ? 'PAN' : 'WHEEL ZOOM'}
          onWheel={(e) => {
            e.preventDefault();
            const delta = e.deltaY < 0 ? 0.2 : -0.2;
            setZoom((z) => {
              const next = clampZoom(z + delta);
              if (next <= 1) setPan({ x: 0, y: 0 });
              return next;
            });
          }}
          onPointerDown={(e) => {
            if (zoom <= 1) return;
            draggingRef.current = true;
            lastPtrRef.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current || zoom <= 1) return;
            const dx = e.clientX - lastPtrRef.current.x;
            const dy = e.clientY - lastPtrRef.current.y;
            lastPtrRef.current = { x: e.clientX, y: e.clientY };
            setPan((prev) => ({
              x: Math.max(-680, Math.min(680, prev.x + dx)),
              y: Math.max(-440, Math.min(440, prev.y + dy)),
            }));
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          onPointerLeave={() => {
            draggingRef.current = false;
          }}
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            draggable={false}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
          />
          {hasMultiple && (
            <>
              <button
                type="button"
                className="lightbox-nav-btn lightbox-nav-prev"
                aria-label="Previous plate"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i - 1 + slides.length) % slides.length);
                }}
              >
                ←
              </button>
              <button
                type="button"
                className="lightbox-nav-btn lightbox-nav-next"
                aria-label="Next plate"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i + 1) % slides.length);
                }}
              >
                →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
