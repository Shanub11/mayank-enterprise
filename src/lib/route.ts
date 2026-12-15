import { useMemo, useSyncExternalStore } from "react";

export type Route =
  | { name: "home" }
  | { name: "enquiry" }
  | { name: "product"; slug: string }
  | { name: "notFound" };

const HOME: Route = { name: "home" };
const ENQUIRY: Route = { name: "enquiry" };
const NOT_FOUND: Route = { name: "notFound" };

/**
 * Turn location.hash into a route. Anything that does not start with "#/" is
 * the home page, because home sections use plain anchors like "#products".
 */
export function parseHash(hash: string): Route {
  if (!hash.startsWith("#/")) return HOME;

  const path = hash.slice(2);
  if (path === "enquiry") return ENQUIRY;

  if (path.startsWith("product/")) {
    const encodedSlug = path.slice("product/".length);
    if (!encodedSlug) return NOT_FOUND;
    try {
      const slug = decodeURIComponent(encodedSlug);
      return slug ? { name: "product", slug } : NOT_FOUND;
    } catch {
      return NOT_FOUND;
    }
  }

  return NOT_FOUND;
}

// Set on the first in-app hash change, so a link can tell a visitor who came
// from the catalogue (Back restores it) from one who opened a deep link.
let navigatedWithinApp = false;

/** True once the hash has changed inside the app. */
export function hasNavigatedWithinApp(): boolean {
  return navigatedWithinApp;
}

function subscribeToHash(onChange: () => void): () => void {
  const handleChange = () => {
    navigatedWithinApp = true;
    onChange();
  };
  window.addEventListener("hashchange", handleChange);
  return () => window.removeEventListener("hashchange", handleChange);
}

function getHash(): string {
  return window.location.hash;
}

function getServerHash(): string {
  return "";
}

/** The raw location.hash, so a plain anchor change still reacts on home. */
export function useHash(): string {
  return useSyncExternalStore(subscribeToHash, getHash, getServerHash);
}

/** The current route, kept in sync with the browser's hash. */
export function useRoute(): Route {
  const hash = useHash();
  return useMemo(() => parseHash(hash), [hash]);
}
