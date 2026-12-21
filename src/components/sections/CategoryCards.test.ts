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
  it("renders four category cards with one stretched title link each and an Explore row", () => {
    const html = renderCategories();
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"([^>]*)>/g)];
    const categoryLinks = links.filter((match) => match[1] !== "/products");
    expect(links).toHaveLength(productCategories.length + 1);
    expect(categoryLinks.map((match) => match[1])).toEqual(
      productCategories.map((category) => `/products/${category.slug}`),
    );
    for (const link of categoryLinks) {
      expect(link[0]).toContain("after:absolute after:inset-0");
    }
    expect(html.match(/Explore/g)).toHaveLength(productCategories.length);
    expect(html).toContain("lucide-arrow-right");
    expect(html).not.toContain("Add to enquiry");
    expect(html).not.toMatch(/\b\d+ products?\b/);
  });

  it("renders each 16:10 photo with object-cover, lazy loading and the full description", () => {
    const html = renderCategories();
    expect(html.match(/aspect-\[16\/10\]/g)).toHaveLength(productCategories.length);
    expect(html).toContain("object-cover");
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    for (const category of productCategories) {
      expect(category.image).toBeDefined();
      expect(html).toContain(`alt="${category.image?.alt}"`);
      expect(html).toContain(`width="${category.image?.width}"`);
      expect(html).toContain(category.description);
    }
    expect(html).not.toContain("line-clamp");
  });

  it("renders white bordered cards on the canvas with accent hover", () => {
    const html = renderCategories();
    expect(html).toContain("rounded-card border border-line bg-surface shadow-sm");
    expect(html).toContain("hover:border-accent/40");
    expect(html).toContain("group-hover:text-accent");
    expect(html).not.toContain("hover:border-ink");
    expect(html).not.toContain("group-hover:scale");
    expect(html).not.toContain("group-hover:translate");
  });

  it("shows the Product catalogue eyebrow, title, intro and the View all products link", () => {
    const html = renderCategories();
    expect(html).toContain("Product catalogue");
    expect(html).toMatch(/<h2[^>]*>Categories<\/h2>/);
    expect(html).toContain("Browse the four main product categories.");
    expect(html).toContain('href="/products"');
    expect(html).toContain("View all products");
  });
});
