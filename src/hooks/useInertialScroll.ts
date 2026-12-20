import { useEffect, useRef } from 'react';

function isWithinScrollableChild(target: EventTarget | null, deltaY: number): boolean {
  if (!(target instanceof Element)) return false;
  let el: Element | null = target;
  while (el && el !== document.body && el !== document.documentElement) {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (
      (overflowY === 'auto' || overflowY === 'scroll') &&
      el.scrollHeight > el.clientHeight + 2
    ) {
      const atTop = el.scrollTop <= 0 && deltaY < 0;
      const atBottom =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0;
      if (!atTop && !atBottom) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Lightweight RAF Lerp inertial smooth scrolling on window wheel events.
 * Preserves native scroll inside overlays/drawers and falls back cleanly on reduced-motion.
 */
export function useInertialScroll(isLocked: boolean) {
  const targetYRef = useRef(0);
  const currentYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches || isLocked) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      activeRef.current = false;
      return;
    }

    targetYRef.current = window.scrollY;
    currentYRef.current = window.scrollY;

    const step = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetYRef.current = Math.max(0, Math.min(maxScroll, targetYRef.current));
      const diff = targetYRef.current - currentYRef.current;

      if (Math.abs(diff) < 0.45) {
        currentYRef.current = targetYRef.current;
        window.scrollTo(0, currentYRef.current);
        activeRef.current = false;
        rafRef.current = null;
        return;
      }

      currentYRef.current += diff * 0.085;
      window.scrollTo(0, currentYRef.current);
      rafRef.current = window.requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaY) < 0.1) return;
      if (isWithinScrollableChild(e.target, e.deltaY)) return;

      e.preventDefault();
      if (!activeRef.current) {
        currentYRef.current = window.scrollY;
        targetYRef.current = window.scrollY;
      }
      targetYRef.current += e.deltaY * 1.05;

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      targetYRef.current = Math.max(0, Math.min(maxScroll, targetYRef.current));

      if (!activeRef.current) {
        activeRef.current = true;
        rafRef.current = window.requestAnimationFrame(step);
      }
    };

    const syncNativeScroll = () => {
      if (!activeRef.current) {
        targetYRef.current = window.scrollY;
        currentYRef.current = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', syncNativeScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', syncNativeScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      activeRef.current = false;
    };
  }, [isLocked]);

  const scrollToTopOrElement = (targetId?: string, instant = false) => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let destination = 0;
    if (targetId) {
      const el = document.getElementById(targetId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      destination = Math.max(0, window.scrollY + rect.top - 64);
    }

    if (instant || reducedMotion.matches) {
      window.scrollTo(0, destination);
      currentYRef.current = destination;
      targetYRef.current = destination;
      return;
    }

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    currentYRef.current = window.scrollY;
    targetYRef.current = destination;
    activeRef.current = true;

    const animateJump = () => {
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const clampedTarget = Math.max(0, Math.min(maxScroll, targetYRef.current));
      const diff = clampedTarget - currentYRef.current;

      if (Math.abs(diff) < 0.75) {
        currentYRef.current = clampedTarget;
        window.scrollTo(0, currentYRef.current);
        activeRef.current = false;
        rafRef.current = null;
        return;
      }
      currentYRef.current += diff * 0.16;
      window.scrollTo(0, currentYRef.current);
      rafRef.current = window.requestAnimationFrame(animateJump);
    };

    rafRef.current = window.requestAnimationFrame(animateJump);
  };

  return { scrollToTopOrElement };
}
