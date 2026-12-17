import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import {
  ENQUIRY_META,
  HOME_META,
  NOT_FOUND_META,
  PRODUCTS_META,
  getAllRouteMeta,
  getProductMeta,
} from "./pageMeta";

describe("route metadata", () => {
  const routes = getAllRouteMeta(products);

  it("provides a non-empty unique title for every route", () => {
    const titles = routes.map(({ title }) => title);
    expect(titles.every((title) => title.trim().length > 0)).toBe(true);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("keeps all titles and descriptions within search display limits", () => {
    for (const { title, description } of routes) {
      expect(title.length, title).toBeLessThan(60);
      expect(description.length, title).toBeLessThan(160);
    }
  });

  it("uses product names and product descriptions without appended copy", () => {
    for (const product of products) {
      expect(getProductMeta(product)).toEqual({
        title: `${product.name} | Mayank Enterprise`,
        description: product.shortDescription,
      });
    }
  });

  it("marks the enquiry list and not-found view noindex", () => {
    expect(ENQUIRY_META.noindex).toBe(true);
    expect(NOT_FOUND_META.noindex).toBe(true);
    expect(HOME_META.noindex).toBeUndefined();
    expect(PRODUCTS_META.noindex).toBeUndefined();
  });
});
