import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { site } from "../../config/site";
import { Hero } from "./Hero";

function renderHero(): string {
  return renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Hero)),
  );
}

describe("Hero", () => {
  it("renders the full-bleed photo as a single eager img with webp srcset", () => {
    const html = renderHero();
    expect(html).not.toContain("<picture");
    expect(html).toContain('src="/images/hero-1920.webp"');
    expect(html).toContain(
      'srcSet="/images/hero-960.webp 960w, /images/hero-1920.webp 1920w"',
    );
    expect(html).toContain('sizes="100vw"');
    expect(html).toContain('alt=""');
    expect(html).toContain('width="1920"');
    expect(html).toContain('height="1080"');
    expect(html).toContain('fetchPriority="high"');
    expect(html).toContain('loading="eager"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain("home-hero-photo");
  });

  it("renders one h1 with the supplied copy and both actions", () => {
    const html = renderHero();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain(site.hero.headline);
    expect(html).toContain(site.hero.text);
    expect(html).toContain('href="/products"');
    expect(html).toContain("Browse products");
    expect(html).toContain('href="/enquiry"');
    expect(html).toContain("Send enquiry");
    expect(html).toContain('aria-hidden="true" class="home-hero-scrim"');
  });
});
