import { getProduct } from "./catalogue";
import { isValidQuantity, MIN_QUANTITY } from "./quantity";
import type { EnquiryItem, Product } from "../types";

export const STORAGE_KEY = "business-enquiry-basket-v1";
export const BASKET_STORAGE_VERSION = 1;

/** The parts of Web Storage this module uses, so tests can pass a fake. */
export type StorageLike = Pick<Storage, "getItem" | "setItem">;

export interface LoadedBasket {
  items: EnquiryItem[];
  /** False when storage is unavailable, so the list lives in memory only. */
  persistent: boolean;
}

interface StoredBasket {
  version: number;
  items: EnquiryItem[];
}

/** window.localStorage, or null when there is no window or access throws. */
export function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Keep the parts of one stored row that the current catalogue allows. */
function cleanItem(raw: unknown, catalogue: readonly Product[]): EnquiryItem | null {
  if (!isRecord(raw)) return null;
  const { productId, variantId, quantity } = raw;
  if (typeof productId !== "string") return null;
  const product = getProduct(catalogue, productId);
  if (!product) return null;

  const cleaned: EnquiryItem = { productId: product.id };

  if (typeof variantId === "string") {
    // An unknown variant is dropped; the product itself stays.
    const variant = product.variants?.find((candidate) => candidate.id === variantId);
    if (variant) cleaned.variantId = variant.id;
  }

  if (product.quantityEnabled) {
    cleaned.quantity = isValidQuantity(quantity) ? quantity : MIN_QUANTITY;
  }

  return cleaned;
}

/**
 * Read the saved enquiry list. Never throws: bad data is dropped and an
 * unavailable storage falls back to an empty in-memory list.
 */
export function loadBasket(
  catalogue: readonly Product[],
  storage: StorageLike | null = getDefaultStorage(),
): LoadedBasket {
  if (!storage) return { items: [], persistent: false };

  let stored: string | null;
  try {
    stored = storage.getItem(STORAGE_KEY);
  } catch {
    return { items: [], persistent: false };
  }

  if (!stored) return { items: [], persistent: true };

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    return { items: [], persistent: true };
  }

  if (!isRecord(parsed) || parsed.version !== BASKET_STORAGE_VERSION) {
    return { items: [], persistent: true };
  }
  if (!Array.isArray(parsed.items)) return { items: [], persistent: true };

  const items: EnquiryItem[] = [];
  const seen = new Set<string>();
  for (const raw of parsed.items) {
    const item = cleanItem(raw, catalogue);
    if (!item || seen.has(item.productId)) continue;
    seen.add(item.productId);
    items.push(item);
  }

  return { items, persistent: true };
}

/** Write the enquiry list. True when it was stored. */
export function saveBasket(
  items: readonly EnquiryItem[],
  storage: StorageLike | null = getDefaultStorage(),
): boolean {
  if (!storage) return false;
  const payload: StoredBasket = { version: BASKET_STORAGE_VERSION, items: [...items] };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}
