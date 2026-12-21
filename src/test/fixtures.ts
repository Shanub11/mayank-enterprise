import type { Product } from "../types";

/** Test-only products, used by logic tests instead of the full catalogue. */
export const plainProduct: Product = {
  id: "hex-bolts-m12",
  slug: "hex-bolts-m12",
  name: "Hex bolts, M12",
  categoryId: "fasteners-and-anchor-hardware",
  category: "industrial-hardware",
  subcategory: "Fasteners and Anchor Hardware",
  shortDescription: "Zinc-plated hex bolts.",
  images: [],
};

export const variantProduct: Product = {
  id: "anchor-plates",
  slug: "anchor-plates",
  name: "Anchor plates",
  categoryId: "structural-steel",
  category: "industrial-hardware",
  subcategory: "Structural Steel",
  shortDescription: "Plate with two drilled holes.",
  images: [],
  variants: [
    { id: "size-12", name: "12 mm" },
    { id: "size-16", name: "16 mm" },
  ],
  quantityEnabled: true,
};

export const quantityProduct: Product = {
  id: "grinding-discs",
  slug: "grinding-discs",
  name: "Grinding discs, 100 mm",
  categoryId: "abrasives-and-grinding-products",
  category: "machines-and-equipment",
  subcategory: "Abrasives and Grinding Products",
  shortDescription: "Cutting and grinding discs.",
  images: [],
  quantityEnabled: true,
};

export const specialProduct: Product = {
  id: "gauge-1-4",
  slug: "gauge-1-4",
  name: 'Gauge 1/4" & pipe #3 — "steel" 50% + 2 ? ₹',
  categoryId: "industrial-valves-and-flow-meters",
  category: "industrial-hardware",
  subcategory: "Industrial Valves and Flow Meters",
  shortDescription: "Test fixture with special characters.",
  images: [],
};

export const fixtureProducts: readonly Product[] = [
  plainProduct,
  variantProduct,
  quantityProduct,
  specialProduct,
];

/** A fake Web Storage for tests. */
export function createFakeStorage(initialValue: string | null = null) {
  const store = {
    value: initialValue,
    getItem(key: string): string | null {
      return key === "business-enquiry-basket-v1" ? store.value : null;
    },
    setItem(key: string, value: string): void {
      if (key === "business-enquiry-basket-v1") store.value = value;
    },
  };
  return store;
}

/** A storage that throws on every access, like a browser in private mode. */
export function createBrokenStorage() {
  return {
    getItem(): string | null {
      throw new Error("storage blocked");
    },
    setItem(): void {
      throw new Error("storage blocked");
    },
  };
}
