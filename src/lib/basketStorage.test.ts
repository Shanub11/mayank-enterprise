import { describe, expect, it } from "vitest";
import { BASKET_STORAGE_VERSION, STORAGE_KEY, loadBasket, saveBasket } from "./basketStorage";
import { createBrokenStorage, createFakeStorage, fixtureProducts } from "../test/fixtures";

function store(payload: unknown): string {
  return JSON.stringify(payload);
}

describe("loadBasket", () => {
  it("returns an empty, persistent list when nothing is stored", () => {
    expect(loadBasket(fixtureProducts, createFakeStorage())).toEqual({
      items: [],
      persistent: true,
    });
  });

  it("round-trips a saved list", () => {
    const storage = createFakeStorage();
    const items = [
      { productId: "anchor-plates", variantId: "size-12", quantity: 4 },
      { productId: "hex-bolts-m12" },
    ];
    expect(saveBasket(items, storage)).toBe(true);
    expect(loadBasket(fixtureProducts, storage)).toEqual({ items, persistent: true });
  });

  it("writes the versioned shape", () => {
    expect(STORAGE_KEY).toBe("business-enquiry-basket-v1");
    const storage = createFakeStorage();
    saveBasket([{ productId: "hex-bolts-m12" }], storage);
    expect(JSON.parse(storage.value as string)).toEqual({
      version: BASKET_STORAGE_VERSION,
      items: [{ productId: "hex-bolts-m12" }],
    });
  });

  it("falls back to memory when storage is unavailable", () => {
    expect(loadBasket(fixtureProducts, null)).toEqual({ items: [], persistent: false });
    expect(loadBasket(fixtureProducts, createBrokenStorage())).toEqual({
      items: [],
      persistent: false,
    });
    expect(saveBasket([], createBrokenStorage())).toBe(false);
    expect(saveBasket([], null)).toBe(false);
  });

  it("drops invalid JSON", () => {
    expect(loadBasket(fixtureProducts, createFakeStorage("{not json"))).toEqual({
      items: [],
      persistent: true,
    });
  });

  it("drops a payload of the wrong shape or version", () => {
    for (const payload of [
      store([]),
      store(null),
      store("text"),
      store({ version: 2, items: [{ productId: "hex-bolts-m12" }] }),
      store({ items: [{ productId: "hex-bolts-m12" }] }),
      store({ version: 1, items: "not an array" }),
      store({ version: 1 }),
    ]) {
      expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([]);
    }
    expect(loadBasket(fixtureProducts, createFakeStorage(store({ version: 2, items: [] })))).toEqual({
      items: [],
      persistent: true,
    });
  });

  it("drops malformed rows and unknown products", () => {
    const payload = store({
      version: 1,
      items: [
        null,
        42,
        "hex-bolts-m12",
        { quantity: 2 },
        { productId: 7 },
        { productId: "no-such-product" },
        { productId: "hex-bolts-m12" },
      ],
    });
    expect(loadBasket(fixtureProducts, createFakeStorage(payload))).toEqual({
      items: [{ productId: "hex-bolts-m12" }],
      persistent: true,
    });
  });

  it("drops a variant that does not belong and keeps the product", () => {
    const payload = store({
      version: 1,
      items: [
        { productId: "anchor-plates", variantId: "size-99" },
        { productId: "hex-bolts-m12", variantId: "size-12" },
      ],
    });
    expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([
      { productId: "anchor-plates", quantity: 1 },
      { productId: "hex-bolts-m12" },
    ]);
  });

  it("keeps a valid variant", () => {
    const payload = store({
      version: 1,
      items: [{ productId: "anchor-plates", variantId: "size-16" }],
    });
    expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([
      { productId: "anchor-plates", variantId: "size-16", quantity: 1 },
    ]);
  });

  it("sets quantity 1 when a saved quantity is missing or invalid", () => {
    for (const quantity of [undefined, 0, -5, 2.5, 10000, "3"]) {
      const payload = store({ version: 1, items: [{ productId: "grinding-discs", quantity }] });
      expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([
        { productId: "grinding-discs", quantity: 1 },
      ]);
    }
  });

  it("keeps a valid quantity only when the product takes one", () => {
    const payload = store({
      version: 1,
      items: [
        { productId: "quantity-product", quantity: 5 },
        { productId: "grinding-discs", quantity: 5 },
        { productId: "grinding-discs", quantity: 0 },
        { productId: "grinding-discs", quantity: 2.5 },
        { productId: "grinding-discs", quantity: 10000 },
        { productId: "grinding-discs", quantity: "3" },
        { productId: "hex-bolts-m12", quantity: 2 },
      ],
    });
    expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([
      { productId: "grinding-discs", quantity: 5 },
      { productId: "hex-bolts-m12" },
    ]);
  });

  it("drops a repeated product", () => {
    const payload = store({
      version: 1,
      items: [{ productId: "hex-bolts-m12" }, { productId: "hex-bolts-m12", quantity: 3 }],
    });
    expect(loadBasket(fixtureProducts, createFakeStorage(payload)).items).toEqual([
      { productId: "hex-bolts-m12" },
    ]);
  });
});

