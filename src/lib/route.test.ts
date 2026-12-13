import { describe, expect, it } from "vitest";
import { parseHash } from "./route";

describe("parseHash", () => {
  it("treats empty, bare and plain anchors as the home page", () => {
    expect(parseHash("")).toEqual({ name: "home" });
    expect(parseHash("#")).toEqual({ name: "home" });
    expect(parseHash("#products")).toEqual({ name: "home" });
    expect(parseHash("#about")).toEqual({ name: "home" });
    expect(parseHash("#contact")).toEqual({ name: "home" });
  });

  it("reads the top anchor as the home page", () => {
    expect(parseHash("#top")).toEqual({ name: "home" });
    expect(parseHash("#/")).toEqual({ name: "notFound" });
  });

  it("reads the enquiry view", () => {
    expect(parseHash("#/enquiry")).toEqual({ name: "enquiry" });
  });

  it("reads a product view and decodes the slug", () => {
    expect(parseHash("#/product/hex-bolts-m12")).toEqual({
      name: "product",
      slug: "hex-bolts-m12",
    });
    expect(parseHash("#/product/pipe%20fitting")).toEqual({
      name: "product",
      slug: "pipe fitting",
    });
    expect(parseHash("#/product/%E0%A4%AA%E0%A4%BE%E0%A4%87%E0%A4%AA")).toEqual({
      name: "product",
      slug: "पाइप",
    });
  });

  it("returns not found for a bad product slug", () => {
    expect(parseHash("#/product/")).toEqual({ name: "notFound" });
    expect(parseHash("#/product/%E0%A4%A")).toEqual({ name: "notFound" });
    expect(parseHash("#/product/%")).toEqual({ name: "notFound" });
  });

  it("returns not found for any other view path", () => {
    expect(parseHash("#/unknown")).toEqual({ name: "notFound" });
    expect(parseHash("#/enquiry/extra")).toEqual({ name: "notFound" });
    expect(parseHash("#/product")).toEqual({ name: "notFound" });
  });

  it("is strict about trailing slashes", () => {
    expect(parseHash("#/enquiry/")).toEqual({ name: "notFound" });
    expect(parseHash("#/product/hex-bolts-m12/")).toEqual({
      name: "product",
      slug: "hex-bolts-m12/",
    });
  });

  it("handles odd input without throwing", () => {
    expect(parseHash("#/ENQUIRY")).toEqual({ name: "notFound" });
    expect(parseHash("#/enquiry?x=1")).toEqual({ name: "notFound" });
    expect(parseHash("enquiry")).toEqual({ name: "home" });
    expect(parseHash("#product/hex-bolts-m12")).toEqual({ name: "home" });
    expect(parseHash("#//enquiry")).toEqual({ name: "notFound" });
    expect(parseHash("   ")).toEqual({ name: "home" });
  });
});
