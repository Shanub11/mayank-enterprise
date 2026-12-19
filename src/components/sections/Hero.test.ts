import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { site } from "../../config/site";
import { Hero } from "./Hero";

function renderHero(): string {
  return renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Hero)),
  );
}

afterEach(() => {
  delete site.heroImage;
});

describe("Hero", () => {
  it("renders text only when no hero photo is set", () => {
    const html = renderHero();
    expect(html).not.toContain("<img");
    expect(html).toContain(site.hero.headline);
    expect(html).toContain("Browse products");
    expect(html).toContain("Send enquiry");
  });

  it("renders the photo with its alt, width and height when set", () => {
    site.heroImage = {
      src: "/images/test-hero.webp",
      alt: "Steel pipes stacked in the owner's warehouse",
      width: 1600,
      height: 1000,
    };
    const html = renderHero();
    expect(html).toContain('src="/images/test-hero.webp"');
    expect(html).toContain('alt="Steel pipes stacked in the owner&#x27;s warehouse"');
    expect(html).toContain('width="1600"');
    expect(html).toContain('height="1000"');
  });
});
