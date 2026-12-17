import { describe, expect, it } from "vitest";
import { MAX_QUANTITY, MIN_QUANTITY, clampQuantity, isValidQuantity } from "./quantity";

describe("clampQuantity", () => {
  it("keeps a whole number inside the range", () => {
    expect(clampQuantity(1)).toBe(1);
    expect(clampQuantity(25)).toBe(25);
    expect(clampQuantity(MAX_QUANTITY)).toBe(MAX_QUANTITY);
  });

  it("rounds a fraction", () => {
    expect(clampQuantity(2.7)).toBe(3);
    expect(clampQuantity(2.4)).toBe(2);
  });

  it("clamps a value outside the range", () => {
    expect(clampQuantity(0)).toBe(MIN_QUANTITY);
    expect(clampQuantity(-5)).toBe(MIN_QUANTITY);
    expect(clampQuantity(10000)).toBe(MAX_QUANTITY);
  });

  it("falls back to the minimum for values that are not finite numbers", () => {
    for (const value of [
      Number.NaN,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      "3",
      null,
      undefined,
    ]) {
      expect(clampQuantity(value as unknown as number)).toBe(MIN_QUANTITY);
    }
  });
});

describe("isValidQuantity", () => {
  it("accepts whole numbers inside the range only", () => {
    expect(isValidQuantity(1)).toBe(true);
    expect(isValidQuantity(MAX_QUANTITY)).toBe(true);
    expect(isValidQuantity(0)).toBe(false);
    expect(isValidQuantity(2.7)).toBe(false);
    expect(isValidQuantity("3")).toBe(false);
    expect(isValidQuantity(Number.NaN)).toBe(false);
  });
});
