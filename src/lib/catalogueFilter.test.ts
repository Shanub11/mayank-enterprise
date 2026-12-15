import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import { fixtureProducts, specialProduct } from "../test/fixtures";
import {
  MAX_QUERY_LENGTH,
  filterProducts,
  parseFilter,
  serializeFilter,
} from "./catalogueFilter";

function ids(list: readonly { id: string }[]): string[] {
  return list.map((product) => product.id);
}

describe("parseFilter", () => {
  it("reads a section", () => {
    expect(parseFilter("?section=power-tools")).toEqual({ sectionId: "power-tools" });
  });

  it("reads a category and brings its section", () => {
    expect(parseFilter("?category=welding-machines")).toEqual({
      sectionId: "power-tools",
      categoryId: "welding-machines",
    });
  });

  it("reads a query and trims it", () => {
    expect(parseFilter("?q=%20%20flange%20%20")).toEqual({ query: "flange" });
  });

  it("ignores unknown section and category ids", () => {
    expect(parseFilter("?section=nope&category=also-nope")).toEqual({});
  });

  it("ignores a category that is not in the given section", () => {
    expect(parseFilter("?section=power-tools&category=structural-steel")).toEqual({
      sectionId: "power-tools",
    });
  });

  it("returns an empty filter for an empty search", () => {
    expect(parseFilter("")).toEqual({});
    expect(parseFilter("?q=%20%20")).toEqual({});
  });

  it("caps a long query", () => {
    const query = parseFilter(`?q=${"x".repeat(200)}`).query;
    expect(query).toHaveLength(MAX_QUERY_LENGTH);
  });
});

describe("serializeFilter", () => {
  it("writes an empty string for an empty filter", () => {
    expect(serializeFilter({})).toBe("");
    expect(serializeFilter({ query: "   " })).toBe("");
  });

  it("writes each part and leaves out the empty ones", () => {
    expect(serializeFilter({ sectionId: "power-tools" })).toBe("?section=power-tools");
    expect(
      serializeFilter({
        sectionId: "industrial-hardware",
        categoryId: "structural-steel",
        query: "beams",
      }),
    ).toBe("?section=industrial-hardware&category=structural-steel&q=beams");
  });

  it("round-trips special characters", () => {
    const filter = { sectionId: "power-tools", query: 'a & b #c 50% (x) "y"' };
    expect(parseFilter(serializeFilter(filter))).toEqual(filter);
  });
});

describe("filterProducts", () => {
  it("keeps the products of one section", () => {
    expect(filterProducts(products, { sectionId: "power-tools" })).toHaveLength(8);
    expect(filterProducts(products, { sectionId: "safety-accessories" })).toHaveLength(3);
  });

  it("keeps the products of one category", () => {
    const result = filterProducts(products, { categoryId: "welding-machines" });
    expect(result).toHaveLength(4);
    expect(result.every((product) => product.categoryId === "welding-machines")).toBe(true);
  });

  it("matches a query in the name, the description and the category name", () => {
    expect(ids(filterProducts(products, { query: "E7018" }))).toEqual(["mma-electrodes"]);
    expect(ids(filterProducts(products, { query: "ball" }))).toEqual(["ball-valves"]);
    // Category name, product name, description and a variant name all carry "flange".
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

  it("combines section, category and query", () => {
    expect(
      ids(
        filterProducts(products, {
          sectionId: "industrial-hardware",
          categoryId: "industrial-valves-and-flow-meters",
          query: "ball",
        }),
      ),
    ).toEqual(["ball-valves"]);
  });

  it("returns nothing for a category outside the section", () => {
    expect(
      filterProducts(products, { sectionId: "structural-steel", categoryId: "ball-valves" }),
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

  it("ignores ids that are not in the catalogue", () => {
    // parseFilter drops them before they reach this function.
    expect(filterProducts(products, parseFilter("?section=nope&category=nope"))).toHaveLength(
      products.length,
    );
    // A hand-made filter is applied as given, and matches nothing.
    expect(filterProducts(products, { sectionId: "nope" })).toEqual([]);
  });

  it("treats special characters as plain text", () => {
    for (const query of ["&", "#", "%", 'steel" 50']) {
      expect(ids(filterProducts(fixtureProducts, { query })), query).toEqual([specialProduct.id]);
    }
    // "(" and "%" reach the filter percent-encoded in a real link.
    expect(ids(filterProducts(products, parseFilter("?q=%28")))).toContain("flanges");
    expect(ids(filterProducts(products, parseFilter(serializeFilter({ query: "%" }))))).toEqual(
      [],
    );
    expect(filterProducts(products, { query: "zzz(" })).toEqual([]);
  });
});
