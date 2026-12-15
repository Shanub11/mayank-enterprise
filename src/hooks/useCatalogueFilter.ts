import { useCallback, useSyncExternalStore } from "react";
import { parseFilter, serializeFilter } from "../lib/catalogueFilter";
import type { ProductFilter } from "../lib/catalogueFilter";

const EMPTY: ProductFilter = {};
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("popstate", onChange);
  };
}

// The snapshot must keep its identity between changes, or React re-renders forever.
let cachedSearch: string | null = null;
let cachedFilter: ProductFilter = EMPTY;

function getSnapshot(): ProductFilter {
  const search = window.location.search;
  if (search !== cachedSearch) {
    cachedSearch = search;
    cachedFilter = parseFilter(search);
  }
  return cachedFilter;
}

function getServerSnapshot(): ProductFilter {
  return EMPTY;
}

/** True when only the query changes, which belongs in the current history entry. */
function isQueryOnlyChange(current: ProductFilter, next: ProductFilter): boolean {
  return current.sectionId === next.sectionId && current.categoryId === next.categoryId;
}

/**
 * The catalogue filter, kept in the URL search string. A section or category
 * change adds a history entry so Back undoes it; typing in the search updates
 * the current entry so Back does not walk through each character. The hash is
 * left alone, so a product view keeps the filter and Back returns to it.
 */
export function useCatalogueFilter(): [ProductFilter, (next: ProductFilter) => void] {
  const filter = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setFilter = useCallback((next: ProductFilter) => {
    const current = parseFilter(window.location.search);
    const search = serializeFilter(next);
    if (search === window.location.search) return;

    const url = new URL(window.location.href);
    url.search = search;
    if (isQueryOnlyChange(current, next)) {
      window.history.replaceState(window.history.state, "", url);
    } else {
      window.history.pushState(window.history.state, "", url);
    }
    notify();
  }, []);

  return [filter, setFilter];
}
