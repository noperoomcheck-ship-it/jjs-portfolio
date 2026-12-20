/**
 * Detects pure black-line transparent vector sketches/diagrams (04 상대원3동 etc.)
 * that require a crisp light gallery paper mat (#FAF8F5 / #FFFFFF) when displayed
 * inside dark stages or modal plates so black ink strokes never vanish.
 */
export function isLightPaperDiagram(url?: string, explicitFlag?: boolean): boolean {
  if (explicitFlag) return true;
  if (!url) return false;
  const lower = url.toLowerCase();
  return (
    lower.includes('/diagrams/') ||
    lower.includes('_sketch.') ||
    lower.includes('axon-matrix')
  );
}
