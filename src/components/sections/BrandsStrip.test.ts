import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { BrandsStrip } from "./BrandsStrip";

const BRAND_NAMES = [
  "Tata Pipes",
  "Jindal Pipes Ltd.",
  "Surya Pipes",
  "M.S.L Industries",
  "Asian Pipes",
  "Zoloto Valves Ltd.",
];

describe("BrandsStrip", () => {
  const html = renderToStaticMarkup(createElement(BrandsStrip));
  const items = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((match) =>
    match[1].replace(/<[^>]+>/g, "").trim(),
  );

  it("renders the six brand names in order as one flat list", () => {
    expect(items).toEqual(BRAND_NAMES);
    expect(items).toHaveLength(6);
  });

  it("renders no group labels and no stockist note", () => {
    expect(html).not.toContain("stockist");
    let leftover = html.replace(/<[^>]+>/g, " ");
    for (const name of BRAND_NAMES) leftover = leftover.replace(name, " ");
    expect(leftover).not.toMatch(/\bPipes\b|\bValves\b/);
  });

  it("labels the section with the visible heading", () => {
    expect(html).toContain('aria-labelledby="brands-heading"');
    expect(html).toContain('id="brands-heading"');
    expect(html).toMatch(/>Brands we supply</);
  });
});
