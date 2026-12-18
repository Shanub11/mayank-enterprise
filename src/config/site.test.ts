import { describe, expect, it } from "vitest";
import { brandGroups } from "./site";

describe("brandGroups", () => {
  it("lists the brand names with the exact spelling and punctuation", () => {
    expect(brandGroups).toEqual([
      {
        label: "Pipes",
        names: ["Tata Pipes", "Jindal Pipes Ltd.", "Surya Pipes", "M.S.L Industries", "Asian Pipes"],
      },
      {
        label: "Valves",
        names: ["Zoloto Valves Ltd."],
        note: "stockist",
      },
    ]);
  });
});
