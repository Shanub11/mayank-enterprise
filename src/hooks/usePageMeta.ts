import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { business } from "../config/business";
import type { PageMeta } from "../lib/pageMeta";

/** Sets the document title and meta description for the current page. */
export function usePageMeta({ title, description, noindex = false }: PageMeta): void {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = description;

    const setMeta = (selector: string, attribute: "name" | "property", key: string, value: string) => {
      let tag = document.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    };

    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta('meta[property="og:description"]', "property", "og:description", description);

    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (noindex) {
      setMeta('meta[name="robots"]', "name", "robots", "noindex");
    } else {
      robots?.remove();
    }

    const siteUrl = business.siteUrl.replace(/\/+$/, "");
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (siteUrl) {
      const currentUrl = `${siteUrl}${pathname === "/" ? "/" : pathname}`;
      const canonicalLink = canonical ?? document.createElement("link");
      canonicalLink.rel = "canonical";
      canonicalLink.href = currentUrl;
      if (!canonical) document.head.appendChild(canonicalLink);
      setMeta('meta[property="og:url"]', "property", "og:url", currentUrl);
    } else {
      canonical?.remove();
      ogUrl?.remove();
    }
  }, [title, description, noindex, pathname]);
}
