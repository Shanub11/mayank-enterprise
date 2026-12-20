import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { productCategories } from "../../data/categories";
import { CategoryCards } from "./CategoryCards";

function renderCategories(): string {
  return renderToStaticMarkup(createElement(MemoryRouter, null, createElement(CategoryCards)));
}

describe("CategoryCards", () => {
  it("renders four linked tiles in data order with no arrow icon", () => {
    const html = renderCategories();
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    expect(links).toEqual(productCategories.map((category) => `/products/${category.slug}`));
    expect(html).not.toContain("lucide-arrow-right");
    expect(html).not.toContain("<svg");
  });

  it("renders each 4:3 image with photo-grade, paper ground and the full description", () => {
    const html = renderCategories();
    expect(html).toContain("photo-grade size-full rounded-md bg-paper object-cover");
    expect(html).toContain('alt=""');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain('width="640"');
    expect(html).toContain('height="480"');
    expect(html).not.toContain("line-clamp");
    for (const category of productCategories) {
      expect(html).toContain(category.description);
    }
  });

  it("uses the body face for the title and underlines it on hover only", () => {
    const html = renderCategories();
    expect(html).toContain("font-body text-[17px] font-semibold leading-6");
    expect(html).toContain("group-hover:underline group-hover:decoration-2");
    expect(html).not.toContain("hover:border");
    expect(html).not.toContain("group-hover:border");
  });
});
