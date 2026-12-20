export type CatPose = 'perch' | 'startled' | 'loaf' | 'closeup' | 'walk';

interface JinseokCharacterSvgProps {
  width?: number;
  height?: number;
  size?: number;
  pose?: CatPose;
  eyeOffsetX?: number;
  eyeOffsetY?: number;
  framed?: boolean;
  className?: string;
}

/**
 * K2 Studio Cat Silhouette:
 * Sleek, aloof architectural studio cat silhouette in pure ink (#111111)
 * with a single minimal deep-forest-green (#163024) eye slit/dot.
 */
export function JinseokCharacterSvg({
  width,
  height,
  size,
  pose = 'walk',
  eyeOffsetX = 0,
  eyeOffsetY = 0,
  framed = false,
  className = '',
}: JinseokCharacterSvgProps) {
  const w = size ?? width ?? 28;
  const h = size ?? height ?? Math.round(w * 0.78);
  const gx = Math.max(-1.2, Math.min(1.2, eyeOffsetX * 0.28));
  const gy = Math.max(-1.0, Math.min(1.0, eyeOffsetY * 0.25));

  if (pose === 'closeup') {
    return (
      <svg
        width={w}
        height={h}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`jjs-studio-cat ${framed ? 'is-framed' : ''} ${className}`}
        aria-hidden="true"
      >
        <path
          d="M14 54 L16 26 L14 10 L26 20 L38 20 L50 10 L48 26 L50 54 Z"
          fill="#111111"
        />
        <circle cx={26 + gx} cy={31 + gy} r="2.2" fill="#163024" />
        <circle cx={38 + gx} cy={31 + gy} r="2.2" fill="#163024" />
      </svg>
    );
  }

  if (pose === 'loaf' || pose === 'perch') {
    return (
      <svg
        width={w}
        height={h}
        viewBox="0 0 72 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`jjs-studio-cat is-poised ${className}`}
        aria-hidden="true"
      >
        {/* Minimalist seated/poised silhouette */}
        <path
          d="M18 44 C14 44 12 40 13 35 C14 27 20 22 28 22 L38 22 L40 13 L39 5 L45 11 L51 11 L57 5 L56 13 L58 21 C60 25 60 32 58 39 C57 42 54 44 50 44 Z"
          fill="#111111"
        />
        {/* Crisp architectural tail curve */}
        <path
          className="jjs-cat-tail"
          d="M14 41 C6 40 4 33 8 27"
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="square"
          fill="none"
        />
        {/* Minimal deep-green eye */}
        <circle cx={45 + gx} cy={17 + gy} r="1.6" fill="#163024" />
        <circle cx={52 + gx} cy={17 + gy} r="1.6" fill="#163024" />
      </svg>
    );
  }

  // Default 'walk': 28px sleek silhouette striding along a 1px index line
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`jjs-studio-cat is-walking ${className}`}
      aria-hidden="true"
    >
      {/* Sleek striding body + ears */}
      <path
        d="M14 22 C19 18 29 18 39 19 L43 13 L43 6 L48 11 L53 11 L57 6 L57 13 C59 15 59 19 56 21 L52 24 L51 42 L48 42 L47 28 L42 28 L40 42 L37 42 L37 26 L23 26 L20 42 L17 42 L18 28 L13 42 L10 42 L13 24 Z"
        fill="#111111"
      />
      {/* Elevated poised tail */}
      <path
        className="jjs-cat-tail"
        d="M14 22 C8 18 7 10 11 5"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="square"
        fill="none"
      />
      {/* Single deep-forest-green eye glint */}
      <circle cx={53.5 + gx * 0.5} cy={15 + gy * 0.5} r="1.5" fill="#163024" />
    </svg>
  );
}
