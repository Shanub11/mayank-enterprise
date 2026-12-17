/**
 * Photo index rules for the product gallery. The ends do not wrap: a step past
 * the first or last photo stays at that end.
 */

/** Keeps an index inside 0..count-1. An empty list gives 0. */
export function clampIndex(index: number, count: number): number {
  if (count < 1) return 0;
  return Math.min(count - 1, Math.max(0, index));
}

/** Steps by delta photos and stops at the ends. */
export function stepIndex(index: number, delta: number, count: number): number {
  return clampIndex(index + delta, count);
}

/**
 * The photo a key moves to from `index`, or null when the key is not a gallery
 * key. Arrow keys step by one; Home and End go to the first and last photo.
 */
export function indexForKey(index: number, key: string, count: number): number | null {
  if (count < 1) return null;
  const current = clampIndex(index, count);
  switch (key) {
    case "ArrowLeft":
      return stepIndex(current, -1, count);
    case "ArrowRight":
      return stepIndex(current, 1, count);
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}
