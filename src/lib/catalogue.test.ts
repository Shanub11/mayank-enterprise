import { describe, expect, it } from "vitest";
import { getCategoriesForSection, getSectionForCategory } from "./catalogue";

describe("getSectionForCategory", () => {
  it("returns the section of a known category", () => {
    expect(getSectionForCategory("structural-steel")?.id).toBe("industrial-hardware");
    expect(getSectionForCategory("personal-protective-equipment-ppe")?.name).toBe(
      "Safety accessories",
    );
  });

  it("returns undefined for an unknown category id", () => {
    expect(getSectionForCategory("no-such-category")).toBeUndefined();
  });
});

describe("getCategoriesForSection", () => {
  it("returns only the categories of that section, in order", () => {
    expect(getCategoriesForSection("power-tools").map((category) => category.id)).toEqual([
      "welding-machines",
      "welding-automation-and-productivity-equipment",
      "cutting-equipment-and-gas-systems",
    ]);
  });

  it("returns an empty list for an unknown section id", () => {
    expect(getCategoriesForSection("no-such-section")).toEqual([]);
  });
});
