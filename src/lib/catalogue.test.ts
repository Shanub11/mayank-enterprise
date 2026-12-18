import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import {
  getCategory,
  getFeaturedProducts,
  getProductCategory,
  getProductsByCategory,
  getSubcategories,
  validateCatalogue,
} from "./catalogue";

describe("catalogue helpers", () => {
  it("finds a main category by slug", () => {
    expect(getProductCategory("machines-and-equipment")?.name).toBe("Machines and Equipment");
    expect(getProductCategory("no-such-category")).toBeUndefined();
  });

  it("finds subcategories in display order", () => {
    expect(getSubcategories("safety-accessories").map((category) => category.id)).toEqual([
      "personal-protective-equipment-ppe",
    ]);
    expect(getSubcategories("machines-and-equipment").map((category) => category.id)).toEqual([
      "welding-machines",
      "welding-automation-and-productivity-equipment",
      "cutting-equipment-and-gas-systems",
      "abrasives-and-grinding-products",
    ]);
    expect(getSubcategories("no-such-category")).toEqual([]);
  });

  it("returns only the products of one main category", () => {
    expect(getProductsByCategory(products, "safety-accessories")).toHaveLength(3);
    expect(getProductsByCategory(products, "machines-and-equipment")).toHaveLength(9);
    expect(getProductsByCategory(products, "industrial-hardware")).toHaveLength(20);
    expect(getProductsByCategory(products, "welding-consumables")).toHaveLength(9);
  });

  it("selects exactly six featured products across the four categories", () => {
    const featured = getFeaturedProducts(products);
    expect(featured).toHaveLength(6);
    const counts = featured.reduce<Record<string, number>>((acc, product) => {
      acc[product.category] = (acc[product.category] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({
      "industrial-hardware": 2,
      "welding-consumables": 2,
      "machines-and-equipment": 1,
      "safety-accessories": 1,
    });
  });

  it("finds a catalogue category by id", () => {
    expect(getCategory("welding-machines")?.category).toBe("machines-and-equipment");
  });

  it("passes the catalogue validation", () => {
    expect(() => validateCatalogue(products)).not.toThrow();
  });

  it("throws on a duplicate product id and an invalid category", () => {
    const first = products[0];
    expect(() => validateCatalogue([...products, first])).toThrow(/Duplicate product id/);
    expect(() =>
      validateCatalogue([{ ...first, category: "no-such-category" as never }]),
    ).toThrow(/invalid main category/);
  });
});
