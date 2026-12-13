import { describe, expect, it } from "vitest";
import { MAX_QUANTITY, MIN_QUANTITY } from "../lib/quantity";
import { enquiryReducer, getStatusMessage, initialEnquiryState } from "./enquiryReducer";
import type { EnquiryState } from "./enquiryReducer";
import { plainProduct, quantityProduct, variantProduct } from "../test/fixtures";

function stateWith(...actions: Parameters<typeof enquiryReducer>[1][]): EnquiryState {
  return actions.reduce(enquiryReducer, initialEnquiryState);
}

describe("enquiryReducer", () => {
  it("adds a product without a quantity when the product takes none", () => {
    const state = stateWith({ type: "add", product: plainProduct });
    expect(state.items).toEqual([{ productId: "hex-bolts-m12" }]);
    expect(getStatusMessage(state)).toBe("Added Hex bolts, M12 to your enquiry list");
  });

  it("adds a quantity product with quantity 1", () => {
    const state = stateWith({ type: "add", product: quantityProduct });
    expect(state.items).toEqual([{ productId: "grinding-discs", quantity: 1 }]);
  });

  it("does not duplicate a product", () => {
    const first = stateWith({ type: "add", product: plainProduct });
    const second = enquiryReducer(first, { type: "add", product: plainProduct });
    expect(second).toBe(first);
    expect(second.items).toHaveLength(1);
  });

  it("removes a product and reports it", () => {
    const state = stateWith(
      { type: "add", product: plainProduct },
      { type: "add", product: variantProduct },
      { type: "remove", product: plainProduct },
    );
    expect(state.items).toEqual([{ productId: "anchor-plates", quantity: 1 }]);
    expect(getStatusMessage(state)).toBe("Removed Hex bolts, M12 from your enquiry list");
  });

  it("keeps the state object when removing something that is not there", () => {
    const state = stateWith({ type: "add", product: plainProduct });
    expect(enquiryReducer(state, { type: "remove", product: variantProduct })).toBe(state);
  });

  it("clamps quantities into the allowed range", () => {
    const state = stateWith({ type: "add", product: quantityProduct });
    expect(
      enquiryReducer(state, { type: "changeQuantity", product: quantityProduct, quantity: 0 }).items[0]
        .quantity,
    ).toBe(MIN_QUANTITY);
    expect(
      enquiryReducer(state, { type: "changeQuantity", product: quantityProduct, quantity: 12000 })
        .items[0].quantity,
    ).toBe(MAX_QUANTITY);
    expect(
      enquiryReducer(state, { type: "changeQuantity", product: quantityProduct, quantity: 3.6 })
        .items[0].quantity,
    ).toBe(4);
    expect(
      enquiryReducer(state, {
        type: "changeQuantity",
        product: quantityProduct,
        quantity: Number.NaN,
      }).items[0].quantity,
    ).toBe(MIN_QUANTITY);
  });

  it("ignores a quantity for a product that takes none", () => {
    const state = stateWith({ type: "add", product: plainProduct });
    const next = enquiryReducer(state, { type: "changeQuantity", product: plainProduct, quantity: 5 });
    expect(next).toBe(state);
  });

  it("sets a variant that belongs to the product", () => {
    const state = stateWith(
      { type: "add", product: variantProduct },
      { type: "changeVariant", product: variantProduct, variantId: "size-16" },
    );
    expect(state.items).toEqual([{ productId: "anchor-plates", quantity: 1, variantId: "size-16" }]);
  });

  it("ignores a variant that does not belong to the product", () => {
    const state = stateWith({ type: "add", product: variantProduct });
    expect(
      enquiryReducer(state, { type: "changeVariant", product: variantProduct, variantId: "size-99" }),
    ).toBe(state);
  });

  it("clears the variant with null", () => {
    const state = stateWith(
      { type: "add", product: variantProduct },
      { type: "changeVariant", product: variantProduct, variantId: "size-12" },
      { type: "changeVariant", product: variantProduct, variantId: null },
    );
    expect(state.items).toEqual([{ productId: "anchor-plates", quantity: 1 }]);
  });

  it("clears the list and reports it", () => {
    const state = stateWith(
      { type: "add", product: plainProduct },
      { type: "add", product: variantProduct },
      { type: "clear" },
    );
    expect(state.items).toEqual([]);
    expect(getStatusMessage(state)).toBe("Cleared your enquiry list");
  });

  it("has an empty status before any action", () => {
    expect(getStatusMessage(initialEnquiryState)).toBe("");
  });
});
