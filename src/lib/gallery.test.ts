import { describe, expect, it } from "vitest";
import { clampIndex, indexForKey, stepIndex } from "./gallery";

describe("clampIndex", () => {
  it("keeps an index inside the photos that exist", () => {
    expect(clampIndex(0, 4)).toBe(0);
    expect(clampIndex(3, 4)).toBe(3);
    expect(clampIndex(-1, 4)).toBe(0);
    expect(clampIndex(9, 4)).toBe(3);
  });

  it("gives 0 for an empty list", () => {
    expect(clampIndex(2, 0)).toBe(0);
    expect(clampIndex(0, 1)).toBe(0);
  });
});

describe("stepIndex", () => {
  it("steps by one photo", () => {
    expect(stepIndex(1, 1, 4)).toBe(2);
    expect(stepIndex(1, -1, 4)).toBe(0);
  });

  it("stops at the ends and does not wrap", () => {
    expect(stepIndex(0, -1, 4)).toBe(0);
    expect(stepIndex(3, 1, 4)).toBe(3);
    expect(stepIndex(0, -5, 4)).toBe(0);
    expect(stepIndex(3, 5, 4)).toBe(3);
  });
});

describe("indexForKey", () => {
  it("moves one photo left or right", () => {
    expect(indexForKey(1, "ArrowRight", 4)).toBe(2);
    expect(indexForKey(2, "ArrowLeft", 4)).toBe(1);
  });

  it("stops at the first and last photo", () => {
    expect(indexForKey(0, "ArrowLeft", 4)).toBe(0);
    expect(indexForKey(3, "ArrowRight", 4)).toBe(3);
  });

  it("jumps to the first or last photo with Home and End", () => {
    expect(indexForKey(2, "Home", 4)).toBe(0);
    expect(indexForKey(0, "End", 4)).toBe(3);
    expect(indexForKey(3, "End", 4)).toBe(3);
  });

  it("ignores keys the gallery does not use", () => {
    expect(indexForKey(1, "Tab", 4)).toBeNull();
    expect(indexForKey(1, "Enter", 4)).toBeNull();
    expect(indexForKey(1, "ArrowRight", 0)).toBeNull();
  });

  it("clamps a stale index before it steps", () => {
    expect(indexForKey(9, "ArrowLeft", 3)).toBe(1);
  });
});
