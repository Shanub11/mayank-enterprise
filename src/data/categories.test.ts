import { describe, expect, it } from "vitest";
import { categories, sections } from "./categories";

describe("sections", () => {
  it("has the four sections with unique ids and orders", () => {
    expect(sections).toHaveLength(4);
    const ids = sections.map((section) => section.id);
    expect(new Set(ids).size).toBe(ids.length);
    const orders = sections.map((section) => section.order).sort((a, b) => a - b);
    expect(orders).toEqual([1, 2, 3, 4]);
  });
});

describe("categories", () => {
  it("has 14 categories with unique ids", () => {
    expect(categories).toHaveLength(14);
    const ids = categories.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("points every category at an existing section", () => {
    const sectionIds = sections.map((section) => section.id);
    for (const category of categories) {
      expect(sectionIds).toContain(category.sectionId);
    }
  });

  it("puts at least one category in every section", () => {
    for (const section of sections) {
      const count = categories.filter((category) => category.sectionId === section.id).length;
      expect(count).toBeGreaterThan(0);
    }
  });

  it("uses unique order values within each section", () => {
    for (const section of sections) {
      const orders = categories
        .filter((category) => category.sectionId === section.id)
        .map((category) => category.order);
      expect(new Set(orders).size).toBe(orders.length);
    }
  });
});
