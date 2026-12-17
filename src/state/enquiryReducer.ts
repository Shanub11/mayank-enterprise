import { clampQuantity } from "../lib/quantity";
import type { EnquiryItem, Product } from "../types";

export type EnquiryEvent =
  | { kind: "added"; name: string }
  | { kind: "removed"; name: string }
  | { kind: "cleared" };

export interface EnquiryState {
  items: EnquiryItem[];
  event?: EnquiryEvent;
}

export type EnquiryAction =
  | { type: "add"; product: Product }
  | { type: "remove"; product: Product }
  | { type: "changeQuantity"; product: Product; quantity: number }
  | { type: "changeVariant"; product: Product; variantId: string | null }
  | { type: "clear" };

export const initialEnquiryState: EnquiryState = { items: [] };

function startsWithQuantity(product: Product): Partial<EnquiryItem> {
  return product.quantityEnabled ? { quantity: 1 } : {};
}

/** The row index for a product, or -1 when it is not in the list. */
function findIndex(items: readonly EnquiryItem[], productId: string): number {
  return items.findIndex((item) => item.productId === productId);
}

/** Pure state changes for the enquiry list. */
export function enquiryReducer(state: EnquiryState, action: EnquiryAction): EnquiryState {
  switch (action.type) {
    case "add": {
      if (findIndex(state.items, action.product.id) !== -1) return state;
      const item: EnquiryItem = { productId: action.product.id, ...startsWithQuantity(action.product) };
      return {
        items: [...state.items, item],
        event: { kind: "added", name: action.product.name },
      };
    }

    case "remove": {
      if (findIndex(state.items, action.product.id) === -1) return state;
      return {
        items: state.items.filter((item) => item.productId !== action.product.id),
        event: { kind: "removed", name: action.product.name },
      };
    }

    case "changeQuantity": {
      const index = findIndex(state.items, action.product.id);
      if (index === -1 || !action.product.quantityEnabled) return state;
      const quantity = clampQuantity(action.quantity);
      if (state.items[index].quantity === quantity) return state;
      const items = state.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, quantity } : item,
      );
      return { items };
    }

    case "changeVariant": {
      const index = findIndex(state.items, action.product.id);
      if (index === -1) return state;
      const { product, variantId } = action;
      if (variantId === null) {
        if (state.items[index].variantId === undefined) return state;
        const items = state.items.map((item, itemIndex) => {
          if (itemIndex !== index) return item;
          const next: EnquiryItem = { productId: item.productId };
          if (item.quantity !== undefined) next.quantity = item.quantity;
          return next;
        });
        return { items };
      }
      const variant = product.variants?.find((candidate) => candidate.id === variantId);
      if (!variant || state.items[index].variantId === variant.id) return state;
      const items = state.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, variantId: variant.id } : item,
      );
      return { items };
    }

    case "clear": {
      if (state.items.length === 0) return state;
      return { items: [], event: { kind: "cleared" } };
    }
  }
}

/** The text for the aria-live region, or an empty string when nothing changed. */
export function getStatusMessage(state: EnquiryState): string {
  const event = state.event;
  if (!event) return "";
  if (event.kind === "added") return `Added ${event.name} to your enquiry list`;
  if (event.kind === "removed") return `Removed ${event.name} from your enquiry list`;
  return "Cleared your enquiry list";
}
