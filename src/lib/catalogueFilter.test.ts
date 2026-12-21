import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import { fixtureProducts, specialProduct } from "../test/fixtures";
import { filterProducts } from "./catalogueFilter";

function ids(list: readonly { id: string }[]): string[] {
  return list.map((product) => product.id);
}

describe("filterProducts", () => {
  it("keeps the products of one main category", () => {
    expect(filterProducts(products, { category: "machines-and-equipment" })).toHaveLength(9);
    expect(filterProducts(products, { category: "safety-accessories" })).toHaveLength(3);
  });

  it("keeps the products of one subcategory", () => {
    const result = filterProducts(products, { subcategoryId: "welding-machines" });
    expect(result).toHaveLength(4);
    expect(result.every((product) => product.categoryId === "welding-machines")).toBe(true);
  });

  it("matches a query in the name, the description and the category name", () => {
    expect(ids(filterProducts(products, { query: "E7018" }))).toEqual(["mma-electrodes"]);
    expect(ids(filterProducts(products, { query: "ball" }))).toEqual(["ball-valves"]);
    expect(ids(filterProducts(products, { query: "flange" }))).toEqual([
      "buttweld-fittings",
      "forged-screwed-fittings",
      "stubends",
      "flanges",
      "beams-tubing",
    ]);
  });

  it("matches a query in a specification value", () => {
    expect(filterProducts(products, { query: "zoloto" })).toHaveLength(5);
  });

  it("combines category, subcategory and query", () => {
    expect(
      ids(
        filterProducts(products, {
          category: "industrial-hardware",
          subcategoryId: "industrial-valves-and-flow-meters",
          query: "ball",
        }),
      ),
    ).toEqual(["ball-valves"]);
  });

  it("returns nothing for a subcategory outside the category", () => {
    expect(
      filterProducts(products, {
        category: "safety-accessories",
        subcategoryId: "welding-machines",
      }),
    ).toEqual([]);
  });

  it("needs every search term", () => {
    expect(ids(filterProducts(products, { query: "erw  pipes" }))).toEqual(["ms-gi-erw-pipes"]);
    expect(filterProducts(products, { query: "erw stainless" })).toEqual([]);
  });

  it("accepts an empty query", () => {
    expect(filterProducts(products, {})).toHaveLength(products.length);
    expect(filterProducts(products, { query: "   " })).toHaveLength(products.length);
  });

  it("returns nothing for a query that matches no product", () => {
    expect(filterProducts(products, { query: "zzzznothing" })).toEqual([]);
  });

  it("ignores unknown category slugs", () => {
    expect(filterProducts(products, { category: "nope" })).toEqual([]);
  });

  it("treats special characters as plain text", () => {
    for (const query of ["&", "#", "%", 'steel" 50']) {
      expect(ids(filterProducts(fixtureProducts, { query })), query).toEqual([specialProduct.id]);
    }
    expect(ids(filterProducts(products, { query: "(" }))).toContain("flanges");
    expect(ids(filterProducts(products, { query: "%" }))).toEqual([]);
    expect(filterProducts(products, { query: "zzz(" })).toEqual([]);
  });
});
