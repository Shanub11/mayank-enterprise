import type { Route } from "./route";

/** The home scroll position and the home URL hash that was showing with it. */
export interface SavedScroll {
  position: number;
  hash: string;
}

/** Nothing remembered yet: a first visit or a direct link. */
export const NO_SAVED_SCROLL: SavedScroll = { position: 0, hash: "" };

/** The home anchor id in a hash: "#products" gives "products", "#/product/x" gives "". */
export function homeAnchorId(routeName: Route["name"], hash: string): string {
  return routeName === "home" && !hash.startsWith("#/") ? hash.slice(1) : "";
}

/**
 * Records the home position while the visitor is still on the home page. Read
 * then, not when leaving, because the shorter view has already clamped the
 * scroll position.
 */
export function captureHomeScroll(getScrollY: () => number, getHash: () => string): SavedScroll {
  return { position: getScrollY(), hash: getHash() };
}

export interface ScrollInput {
  /** The route of the view that is now showing. */
  routeName: Route["name"];
  /** location.hash now. */
  locationHash: string;
  /** True when the view changed since the last render. */
  routeChanged: boolean;
  saved: SavedScroll;
}

export type ScrollPlan =
  | { kind: "anchor"; anchorId: string }
  | { kind: "enterAnchor"; anchorId: string }
  | { kind: "position"; top: number };

/**
 * What a render should scroll to:
 * - "anchor": same view, a different anchor; scroll to it and keep focus on the link.
 * - "enterAnchor": new view at an anchor; focus first, then scroll to the anchor.
 * - "position": new view at the top, or at the saved home position when the
 *   visitor returns to the same home anchor they left from.
 */
export function planScroll({
  routeName,
  locationHash,
  routeChanged,
  saved,
}: ScrollInput): ScrollPlan {
  const anchorId = homeAnchorId(routeName, locationHash);
  if (!routeChanged) return { kind: "anchor", anchorId };

  // A saved position belongs to one home anchor only. Any other anchor wins.
  const returnsToSaved =
    routeName === "home" && saved.position > 0 && locationHash === saved.hash;
  if (returnsToSaved) return { kind: "position", top: saved.position };
  if (anchorId) return { kind: "enterAnchor", anchorId };
  return { kind: "position", top: 0 };
}
