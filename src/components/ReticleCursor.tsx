import { useEffect, useRef } from 'react';

interface ReticleCursorProps {
  onCoordsChange?: (x: number, y: number) => void;
}

/**
 * Minimal 6px Deep-Green Trailing Dot Cursor (Desktop fine pointer only).
 * No crosshairs, no text labels, no magnetic layout shifts.
 */
export function ReticleCursor({ onCoordsChange }: ReticleCursorProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) {
      return;
    }

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId = 0;

    const ensureTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      onCoordsChange?.(Math.round(targetX), Math.round(targetY));

      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        rootRef.current?.classList.add('is-visible');
      }
      ensureTick();
    };

    const onPointerLeave = () => {
      visible = false;
      rootRef.current?.classList.remove('is-visible');
    };

    const tick = () => {
      rafId = 0;
      const node = rootRef.current;
      if (!node || !visible) return;

      const dx = targetX - currentX;
      const dy = targetY - currentY;
      currentX += dx * 0.22;
      currentY += dy * 0.22;
      node.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [onCoordsChange]);

  return (
    <div
      ref={rootRef}
      className="jjs-dot-cursor no-print"
      aria-hidden="true"
    />
  );
}
