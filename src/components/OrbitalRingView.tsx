import { useEffect, useRef, useState } from 'react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { isLightPaperDiagram } from '../utils/media';
import { DraftingPlatePlaceholder } from './DraftingPlatePlaceholder';
import { getCategoryLabel } from './WorkCard';

interface OrbitalRingViewProps {
  projects: ProjectItem[];
  categories: ProjectCategory[];
  onOpen: (slug: string, triggerEl: HTMLElement | null) => void;
}

/**
 * Griflan-Toned Borderless 3D Elliptical Orbital Ring (v3.1).
 * Uses inline perspective(1200px) transform + internal dim scrim (zero CSS filter artifacts, zero text ghosting).
 */
export function OrbitalRingView({
  projects,
  categories,
  onOpen,
}: OrbitalRingViewProps) {
  const count = Math.max(1, projects.length);
  const [activeIndex, setActiveIndex] = useState(0);
  const targetStepsRef = useRef(0);
  const currentStepsRef = useRef(0);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scrimRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef<{ active: boolean; startX: number; lastX: number; moved: number }>({
    active: false,
    startX: 0,
    lastX: 0,
    moved: 0,
  });

  const applyTransforms = (stepsValue: number) => {
    projects.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;
      let offset = idx - stepsValue;
      offset = ((((offset + count / 2) % count) + count) % count) - count / 2;

      const angleRad = (offset / count) * Math.PI * 2;
      const translateX = Math.sin(angleRad) * 430;
      const depth = Math.cos(angleRad); // +1 front, -1 back
      const translateY = (1 - depth) * -18;
      const scale = 0.58 + (depth + 1) * 0.21; // 0.58 ~ 1.00
      const rotateY = -Math.sin(angleRad) * 26;
      const zIndex = Math.round((depth + 1) * 50);
      const dimOpacity = Math.max(0, Math.min(0.68, (1 - depth) * 0.34));

      el.style.transform = `perspective(1200px) translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`;
      el.style.zIndex = String(zIndex);

      const scrim = scrimRefs.current[idx];
      if (scrim) {
        scrim.style.opacity = dimOpacity.toFixed(2);
      }
    });
  };

  useEffect(() => {
    applyTransforms(currentStepsRef.current);
  }, [projects.length]);

  const animateRing = () => {
    const diff = targetStepsRef.current - currentStepsRef.current;
    if (Math.abs(diff) < 0.002) {
      currentStepsRef.current = targetStepsRef.current;
      applyTransforms(currentStepsRef.current);
      rafRef.current = null;
      return;
    }
    currentStepsRef.current += diff * 0.12;
    applyTransforms(currentStepsRef.current);
    rafRef.current = window.requestAnimationFrame(animateRing);
  };

  const kickRing = (nextStepTarget: number) => {
    targetStepsRef.current = nextStepTarget;
    const normIdx = ((Math.round(nextStepTarget) % count) + count) % count;
    setActiveIndex(normIdx);
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(animateRing);
    }
  };

  const stepBy = (delta: number) => {
    kickRing(Math.round(targetStepsRef.current) + delta);
  };

  const focusIndex = (idx: number) => {
    const curNorm = ((Math.round(targetStepsRef.current) % count) + count) % count;
    let delta = idx - curNorm;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    kickRing(Math.round(targetStepsRef.current) + delta);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const activeProject = projects[activeIndex] ?? projects[0];

  return (
    <div className="orbital-ring-shell">
      <div
        className="orbital-ring-stage"
        data-cursor="Rotate"
        onPointerDown={(e) => {
          dragRef.current = {
            active: true,
            startX: e.clientX,
            lastX: e.clientX,
            moved: 0,
          };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          dragRef.current.lastX = e.clientX;
          dragRef.current.moved += Math.abs(dx);
          targetStepsRef.current -= dx / 220;
          currentStepsRef.current += (targetStepsRef.current - currentStepsRef.current) * 0.45;
          applyTransforms(currentStepsRef.current);
        }}
        onPointerUp={() => {
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          kickRing(Math.round(targetStepsRef.current));
        }}
        onPointerLeave={() => {
          if (!dragRef.current.active) return;
          dragRef.current.active = false;
          kickRing(Math.round(targetStepsRef.current));
        }}
      >
        <div className="spatial-perspective-plane" aria-hidden="true" />
        <div className="spatial-canvas-gridlines" aria-hidden="true" />

        <svg
          className="orbital-ellipse-guide"
          viewBox="0 0 1200 320"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="600"
            cy="170"
            rx="510"
            ry="96"
            stroke="rgba(255, 253, 219, 0.08)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        <div className="orbital-ring-track">
          {projects.map((proj, idx) => {
            const isCenter = idx === activeIndex;
            const needsPaperMat = isLightPaperDiagram(
              proj.coverMedia.thumbnailUrl,
              proj.coverMedia.requiresLightPaperMat
            );
            return (
              <button
                key={proj.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                type="button"
                className={`orbital-plate-card ${isCenter ? 'is-center' : ''}`}
                data-cursor={
                  !isCenter
                    ? 'Focus'
                    : proj.slotState === 'forthcoming'
                      ? 'Slot'
                      : 'View ↗'
                }
                onClick={(e) => {
                  if (dragRef.current.moved > 8) return;
                  if (!isCenter) {
                    focusIndex(idx);
                    return;
                  }
                  onOpen(proj.slug, e.currentTarget);
                }}
              >
                <div
                  className={`plate-frame orbital-plate-frame ${
                    needsPaperMat ? 'svg-paper-mat' : ''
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
                  <span
                    ref={(el) => {
                      scrimRefs.current[idx] = el;
                    }}
                    className="orbital-dim-scrim"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div className="container orbital-focus-bar">
          <div>
            <div className="orbital-focus-meta">
              {activeProject.indexNumber} ·{' '}
              {getCategoryLabel(categories, activeProject.categoryId)}
            </div>
            <h3 className="orbital-focus-title">{activeProject.title}</h3>
          </div>

          <div className="orbital-controls">
            <button
              type="button"
              className="text-action-link"
              onClick={() => stepBy(-1)}
            >
              ← Prev
            </button>
            <button
              type="button"
              className="text-action-link"
              onClick={() => stepBy(1)}
            >
              Next →
            </button>
            <button
              type="button"
              className="text-action-link text-action-signal"
              onClick={(e) => onOpen(activeProject.slug, e.currentTarget)}
            >
              ● View Dossier ↗
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
