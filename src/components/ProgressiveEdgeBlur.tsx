const BLUR_LAYERS = [0, 1, 2, 3, 4, 5, 6];

/**
 * Fixed bottom progressive backdrop blur matching Studio-JT (.pblur):
 * 7 stacked gradient-masked layers softly dissolve content exiting the viewport edge,
 * then fade out smoothly once near the bottom footer so closing typography stays crisp.
 */
export function ProgressiveEdgeBlur({ visible }: { visible: boolean }) {
  return (
    <div
      className={`jt-pblur no-print ${visible ? 'is-on' : ''}`}
      aria-hidden="true"
    >
      {BLUR_LAYERS.map((idx) => (
        <i key={idx} />
      ))}
    </div>
  );
}
