import { useEffect, useRef, useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';
import { getCategoryLabel } from './WorkCard';

interface SpatialCanvasViewProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

interface PlateCoord {
  x: number;
  y: number;
  w: number;
}

// Spacious borderless coordinates aligned on the 100vh Griflan perspective stage.
const SPATIAL_SLOTS: PlateCoord[] = [
  { x: -380, y: -150, w: 380 }, // 01 플라뇌르 (Featured anchor)
  { x: 55, y: -165, w: 295 },   // 02 기념관 설계
  { x: -410, y: 140, w: 335 },  // 03 당근 노드
  { x: -5, y: 120, w: 365 },    // 04 상대원3동 펜화
  { x: 405, y: -110, w: 265 },  // 05 Forthcoming
  { x: 390, y: 140, w: 265 },   // 06 Forthcoming
];

/**
 * Griflan Labs inspired Immediate Perspective Spatial Canvas (Default Home Stage).
 * Zero rectangular card borders, subtle 3D perspective floor grid, inertial drag pan & pointer tilt.
 */
export function SpatialCanvasView({
  projects,
  categories,
  onOpen,
}: SpatialCanvasViewProps) {
  const [zoom, setZoom] = useState(0.98);
  const [panDisplay, setPanDisplay] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const draggedDistRef = useRef(0);
  const targetPanRef = useRef({ x: 0, y: 0 });
  const currentPanRef = useRef({ x: 0, y: 0 });
  const startPointerRef = useRef({ x: 0, y: 0 });
  const zoomRef = useRef(0.98);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    zoomRef.current = zoom;
    if (worldRef.current) {
      worldRef.current.style.transform = `translate3d(${currentPanRef.current.x.toFixed(1)}px, ${currentPanRef.current.y.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
    }
  }, [zoom]);

  useEffect(() => {
    const step = () => {
      const dx = targetPanRef.current.x - currentPanRef.current.x;
      const dy = targetPanRef.current.y - currentPanRef.current.y;
      if (Math.abs(dx) > 0.3 || Math.abs(dy) > 0.3) {
        currentPanRef.current.x += dx * 0.14;
        currentPanRef.current.y += dy * 0.14;
        if (worldRef.current) {
          worldRef.current.style.transform = `translate3d(${currentPanRef.current.x.toFixed(1)}px, ${currentPanRef.current.y.toFixed(1)}px, 0) scale(${zoomRef.current.toFixed(3)})`;
        }
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setPanDisplay({
          x: Math.round(currentPanRef.current.x),
          y: Math.round(currentPanRef.current.y),
        });
      }
    };

    const kick = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(step);
      }
    };

    const el = stageRef.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      draggingRef.current = true;
      draggedDistRef.current = 0;
      startPointerRef.current = { x: e.clientX, y: e.clientY };
      el.classList.add('is-panning');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - startPointerRef.current.x;
      const dy = e.clientY - startPointerRef.current.y;
      draggedDistRef.current += Math.hypot(dx, dy);
      startPointerRef.current = { x: e.clientX, y: e.clientY };
      targetPanRef.current.x = Math.max(-520, Math.min(520, targetPanRef.current.x + dx));
      targetPanRef.current.y = Math.max(-340, Math.min(340, targetPanRef.current.y + dy));
      kick();
    };

    const onPointerUp = () => {
      draggingRef.current = false;
      el.classList.remove('is-panning');
    };

    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const resetCamera = () => {
    targetPanRef.current = { x: 0, y: 0 };
    currentPanRef.current = { x: 0, y: 0 };
    setZoom(0.98);
    setPanDisplay({ x: 0, y: 0 });
    if (worldRef.current) {
      worldRef.current.style.transform = `translate3d(0px, 0px, 0) scale(0.98)`;
    }
  };

  return (
    <div className="spatial-canvas-shell">
      <div
        ref={stageRef}
        className="spatial-canvas-stage"
        data-cursor="Drag"
        onWheel={(e) => {
          if (!e.ctrlKey && !e.shiftKey) return;
          e.preventDefault();
          const delta = e.deltaY < 0 ? 0.1 : -0.1;
          setZoom((z) => Math.max(0.55, Math.min(1.65, Number((z + delta).toFixed(2)))));
        }}
      >
        <div className="spatial-perspective-plane" aria-hidden="true" />
        <div className="spatial-canvas-gridlines" aria-hidden="true" />

        <div className="spatial-canvas-corner-hud">
          <span className="coord-num">
            {panDisplay.x >= 0 ? '+' : ''}
            {panDisplay.x.toFixed(2)} / {panDisplay.y >= 0 ? '+' : ''}
            {panDisplay.y.toFixed(2)} · {Math.round(zoom * 100)}%
          </span>
          <div className="spatial-text-actions">
            <button
              type="button"
              className="text-action-link"
              onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
            >
              −
            </button>
            <button
              type="button"
              className="text-action-link"
              onClick={() => setZoom((z) => Math.min(1.65, Number((z + 0.15).toFixed(2))))}
            >
              +
            </button>
            <button type="button" className="text-action-link" onClick={resetCamera}>
              Reset
            </button>
          </div>
        </div>

        <div ref={worldRef} className="spatial-canvas-world">
          {projects.map((proj, idx) => {
            const slot = SPATIAL_SLOTS[idx] ?? {
              x: ((idx % 3) - 1) * 340,
              y: Math.floor(idx / 3) * 240 - 100,
              w: 300,
            };
            const catLabel = getCategoryLabel(categories, proj.categoryId);
            return (
              <button
                key={proj.id}
                type="button"
                className="spatial-node-plate"
                style={{
                  left: `calc(50% + ${slot.x}px)`,
                  top: `calc(50% + ${slot.y}px)`,
                  width: `${slot.w}px`,
                }}
                data-cursor={proj.slotState === 'forthcoming' ? 'Locked' : 'View ↗'}
                onClick={(e) => {
                  if (draggedDistRef.current > 6) return;
                  onOpen(proj.slug, e.currentTarget);
                }}
              >
                <div
                  className={`plate-frame spatial-node-frame ${
                    isLightPaperDiagram(
                      proj.coverMedia.thumbnailUrl,
                      proj.coverMedia.requiresLightPaperMat
                    )
                      ? 'svg-paper-mat'
                      : ''
                  }`}
                >
                  {proj.isPlaceholderSlot ? (
                    <DraftingPlatePlaceholder
                      indexNumber={proj.indexNumber}
                      label={
                        proj.slotState === 'coming_folder'
                          ? '기념관 설계'
                          : `Archive Slot ${proj.indexNumber}`
                      }
                      subLabel={
                        proj.slotState === 'coming_folder'
                          ? '자료 준비 중'
                          : 'Forthcoming'
                      }
                      variant={
                        proj.slotState === 'coming_folder'
                          ? 'coming_folder'
                          : 'forthcoming'
                      }
                    />
                  ) : (
                    <img
                      src={proj.coverMedia.thumbnailUrl}
                      alt={proj.coverMedia.alt || proj.title}
                      draggable={false}
                    />
                  )}
                </div>
                <div className="spatial-node-title">
                  {proj.indexNumber} · {proj.title}
                </div>
                <div className="spatial-node-sub">
                  {catLabel}
                  {proj.slotState === 'in_progress' && ' · 진행 중'}
                  {proj.slotState === 'coming_folder' && ' · 준비 중'}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
