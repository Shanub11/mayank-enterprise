import { describe, expect, it } from "vitest";
import { productCategories, categories } from "./categories";
import { products } from "./products";

/** Ids and slugs are lower-case words joined by single hyphens. */
const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Words held back until the owner confirms them (see _source/catalogue/CONFIRM.md):
 * certification and approval statements, named standards, test claims and
 * technical claims. Delete a term here only when its wording is confirmed.
 */
const HELD_TERMS =
  /AWS|\bIS ?\d|EN ?12413|OSHA|\bCE\b|IBR|certif|approv|100%|radiograph|\bMTC\b|IGBT|duty cycle|cite/i;

describe("products", () => {
  it("loads a catalogue", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("uses unique kebab-case ids and slugs", () => {
    const ids = products.map((product) => product.id);
    const slugs = products.map((product) => product.slug);

    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const value of [...ids, ...slugs]) expect(value).toMatch(KEBAB_CASE);
  });

  it("points every product at an existing catalogue category and main category", () => {
    const categoryIds = new Set(categories.map((category) => category.id));
    const slugs = new Set(productCategories.map((category) => category.slug));

    for (const product of products) {
      expect(categoryIds.has(product.categoryId), product.id).toBe(true);
      expect(slugs.has(product.category), product.id).toBe(true);
      expect(product.subcategory.trim(), product.id).not.toBe("");
    }
  });

  it("has no two product records that differ only by id", () => {
    const fingerprint = (product: (typeof products)[number]) =>
      JSON.stringify({ ...product, id: undefined, slug: undefined });
    const fingerprints = products.map(fingerprint);
    expect(new Set(fingerprints).size).toBe(fingerprints.length);
  });

  it("gives every category at least one product", () => {
    for (const category of categories) {
      const count = products.filter((product) => product.categoryId === category.id).length;
      expect(count, category.id).toBeGreaterThan(0);
    }
  });

  it("gives every product a name and a short description", () => {
    for (const product of products) {
      expect(product.name.trim(), product.id).not.toBe("");
      expect(product.shortDescription.trim(), product.id).not.toBe("");
    }
  });

  it("uses unique, named variants inside each product", () => {
    for (const product of products) {
      const variantIds = (product.variants ?? []).map((variant) => variant.id);

      expect(new Set(variantIds).size, product.id).toBe(variantIds.length);
      for (const variant of product.variants ?? []) {
        expect(variant.id, product.id).toMatch(KEBAB_CASE);
        expect(variant.name.trim(), product.id).not.toBe("");
      }
    }
  });

  // Placeholder state: the owner has supplied no photographs yet. When real
  // photos arrive in src/assets/images/products/<slug>/, this test must change
  // to check each entry has a src and a meaningful alt text.
  it("keeps every images list empty until photos arrive", () => {
    for (const product of products) {
      expect(product.images, product.id).toEqual([]);
    }
  });

  // Nothing in src/data/products.ts may carry a certification, approval or
  // technical claim before the owner confirms it (see _source/catalogue/CONFIRM.md).
  it("contains no held certification or technical claim", () => {
    expect(JSON.stringify(products)).not.toMatch(HELD_TERMS);
  });
});
