import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { site } from "../../config/site";
import { Hero } from "./Hero";

const originalHeroImage = site.heroImage;

function renderHero(): string {
  return renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Hero)),
  );
}

afterEach(() => {
  site.heroImage = originalHeroImage;
});

describe("Hero", () => {
  it("renders the configured photo as a picture with webp srcset and jpg fallback", () => {
    const html = renderHero();
    expect(html).toContain("<picture");
    expect(html).toContain('type="image/webp"');
    expect(html).toContain(
      'srcSet="/images/cover-800.webp 800w, /images/cover-1200.webp 1200w, /images/cover-1600.webp 1600w"',
    );
    expect(html).toContain('sizes="(min-width: 1024px) 46vw, 100vw"');
    expect(html).toContain('src="/images/cover-1200.jpg"');
    expect(html).toContain(
      'alt="Worker in a welding helmet and blue gloves grinding a pipe joint, with sparks beside stainless steel pipes and a blue valve wheel"',
    );
    expect(html).toContain('width="1600"');
    expect(html).toContain('height="899"');
    expect(html).toContain("object-position:30% 50%");
    expect(html).toContain("photo-grade");
    expect(html).not.toContain('loading="lazy"');
  });

  it("renders text only when no hero photo is set", () => {
    site.heroImage = undefined;
    const html = renderHero();
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<picture");
    expect(html).toContain(site.hero.headline);
    expect(html).toContain("Browse products");
    expect(html).toContain("Send enquiry");
  });
});
