import { describe, expect, it } from "vitest";
import { products } from "../data/products";
import { fixtureProducts, specialProduct } from "../test/fixtures";
import { MAX_QUERY_LENGTH, filterProducts, parseFilter, serializeFilter } from "./catalogueFilter";

function ids(list: readonly { id: string }[]): string[] {
  return list.map((product) => product.id);
}

describe("parseFilter", () => {
  it("reads a main category", () => {
    expect(parseFilter("?category=power-tools")).toEqual({ category: "power-tools" });
  });

  it("reads a subcategory", () => {
    expect(parseFilter("?subcategory=welding-machines")).toEqual({
      subcategoryId: "welding-machines",
    });
  });

  it("reads a query and trims it", () => {
    expect(parseFilter("?q=%20%20flange%20%20")).toEqual({ query: "flange" });
  });

  it("ignores unknown ids", () => {
    expect(parseFilter("?category=nope&subcategory=also-nope")).toEqual({});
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
    expect(serializeFilter({ category: "power-tools" })).toBe("?category=power-tools");
    expect(
      serializeFilter({
        category: "industrial-hardware",
        subcategoryId: "structural-steel",
        query: "beams",
      }),
    ).toBe("?category=industrial-hardware&subcategory=structural-steel&q=beams");
  });

  it("round-trips special characters", () => {
    const filter = { category: "power-tools", query: 'a & b #c 50% (x) "y"' };
    expect(parseFilter(serializeFilter(filter))).toEqual(filter);
  });
});

describe("filterProducts", () => {
  it("keeps the products of one main category", () => {
    expect(filterProducts(products, { category: "power-tools" })).toHaveLength(9);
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

  it("ignores ids that are not in the catalogue", () => {
    expect(filterProducts(products, parseFilter("?category=nope&subcategory=nope"))).toHaveLength(
      products.length,
    );
    expect(filterProducts(products, { category: "nope" })).toEqual([]);
  });

  it("treats special characters as plain text", () => {
    for (const query of ["&", "#", "%", 'steel" 50']) {
      expect(ids(filterProducts(fixtureProducts, { query })), query).toEqual([specialProduct.id]);
    }
    expect(ids(filterProducts(products, parseFilter("?q=%28")))).toContain("flanges");
    expect(ids(filterProducts(products, parseFilter(serializeFilter({ query: "%" }))))).toEqual([]);
    expect(filterProducts(products, { query: "zzz(" })).toEqual([]);
  });
});
