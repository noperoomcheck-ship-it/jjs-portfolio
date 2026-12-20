import { useEffect, useState } from 'react';
import { JinseokCharacterSvg, type CatPose } from './JinseokCharacterAvatar';

/**
 * Tracks subtle horizontal/vertical gaze offsets so pupils glide quietly
 * toward the visitor's pointer while keeping the character silhouette calm and minimal.
 */
function useCursorGaze() {
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 4.4;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 3.8;
      setGaze({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return gaze;
}

interface ClickableCatProps {
  pose: CatPose;
  width?: number;
  className?: string;
  onOpenAbout: () => void;
  ariaLabel?: string;
}

/**
 * Interactive #02 Blue-Eyebrow Ink Cat button:
 * Poised single-piece silhouette with subtle cursor gaze, gentle blink/tail sway,
 * hover brow lift, and click-to-open About drawer.
 */
export function InteractiveCatButton({
  pose,
  width = 114,
  className = '',
  onOpenAbout,
  ariaLabel = '고양이 캐릭터 클릭 — 정진석 소개 열기',
}: ClickableCatProps) {
  const [hovered, setHovered] = useState(false);
  const gaze = useCursorGaze();
  const activePose: CatPose = hovered && pose === 'perch' ? 'startled' : pose;

  return (
    <button
      type="button"
      className={`jjs-cat-btn ${className} ${hovered ? 'is-hovered' : ''}`}
      data-cursor="About ↗"
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onOpenAbout}
    >
      <JinseokCharacterSvg
        width={width}
        height={Math.round(width * 0.8)}
        pose={activePose}
        eyeOffsetX={gaze.x}
        eyeOffsetY={gaze.y}
      />
    </button>
  );
}

interface RoamingCatRunnerProps {
  active: boolean;
  direction: 'ltr' | 'rtl';
  laneBottomVh: number;
  onOpenAbout: () => void;
}

/**
 * Optional placeholder kept inert while mascot stays static/minimal-motion
 * (ready for clean future Lottie swap if desired).
 */
export function RoamingCatRunner({
  active,
  direction,
  laneBottomVh,
  onOpenAbout,
}: RoamingCatRunnerProps) {
  void direction;
  void laneBottomVh;
  void onOpenAbout;
  if (!active) return null;
  return null;
}

/**
 * Keeps hero cat serenely perched without cross-viewport roaming jitter.
 */
export function useCatRoamingSchedule(paused: boolean) {
  void paused;
  return { isRunning: false, direction: 'rtl' as const, laneBottomVh: 14 };
}
