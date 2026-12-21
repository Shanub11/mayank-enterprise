import { describe, expect, it } from "vitest";
import { categories, isProductCategorySlug, productCategories } from "./categories";

describe("productCategories", () => {
  it("has the four main categories with unique slugs and orders", () => {
    expect(productCategories).toHaveLength(4);
    const slugs = productCategories.map((category) => category.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const orders = productCategories.map((category) => category.order).sort((a, b) => a - b);
    expect(orders).toEqual([1, 2, 3, 4]);
  });

  it("validates a main category slug", () => {
    expect(isProductCategorySlug("machines-and-equipment")).toBe(true);
    expect(isProductCategorySlug("machines-and-equipment-")).toBe(false);
  });
});

describe("categories", () => {
  it("has 14 categories with unique ids", () => {
    expect(categories).toHaveLength(14);
    const ids = categories.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every category at an existing main category", () => {
    const slugs = productCategories.map((category) => category.slug);
    for (const category of categories) {
      expect(slugs).toContain(category.category);
    }
  });

  it("puts at least one category in every main category", () => {
    for (const main of productCategories) {
      const count = categories.filter((category) => category.category === main.slug).length;
      expect(count).toBeGreaterThan(0);
    }
  });

  it("uses unique order values within each main category", () => {
    for (const main of productCategories) {
      const orders = categories
        .filter((category) => category.category === main.slug)
        .map((category) => category.order);
      expect(new Set(orders).size).toBe(orders.length);
    }
  });

  it("puts abrasives and grinding products in machines and equipment", () => {
    const abrasives = categories.find((category) => category.id === "abrasives-and-grinding-products");
    expect(abrasives?.category).toBe("machines-and-equipment");
  });
});
