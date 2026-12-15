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

function isQueryOnlyChange(current: ProductFilter, next: ProductFilter): boolean {
  return current.category === next.category && current.subcategoryId === next.subcategoryId;
}

/** Temporary filter hook used by the old home catalogue section. */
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
