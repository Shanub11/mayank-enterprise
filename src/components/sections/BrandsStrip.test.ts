import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { brandLogos } from "../../config/site";
import { BrandsStrip } from "./BrandsStrip";

const BRAND_NAMES = [
  "Tata Pipes",
  "Jindal Pipes Ltd.",
  "Surya Pipes",
  "M.S.L Industries",
  "Asian Pipes",
  "Zoloto Valves Ltd.",
];

const LOGO_NAMES = [
  "Tata Pipes",
  "Jindal Pipes Ltd.",
  "Surya Pipes",
  "Asian Pipes",
  "Zoloto Valves Ltd.",
];

const TEXT_ONLY_NAME = "M.S.L Industries";

describe("BrandsStrip", () => {
  const html = renderToStaticMarkup(createElement(BrandsStrip));
  const itemBlocks = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((match) => match[1]);
  const items = itemBlocks.map((block) => block.replace(/<[^>]+>/g, "").trim());

  it("renders the six brand names in order as one flat list", () => {
    expect(items).toEqual(BRAND_NAMES);
    expect(items).toHaveLength(6);
  });

  it("uses a list labelled by the section heading", () => {
    expect(html).toMatch(/<ul[^>]*aria-labelledby="brands-heading"/);
    expect(html.match(/<li[\s>]/g)).toHaveLength(6);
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

  it("shows the five real logo images with captions beneath them", () => {
    for (const name of LOGO_NAMES) {
      const logo = brandLogos[name];
      expect(logo, name).toBeDefined();
      if (!logo) continue;
      const block = itemBlocks[BRAND_NAMES.indexOf(name)] ?? "";
      expect(block, name).toContain("<img");
      expect(block, name).toContain(`src="${logo.src}"`);
      expect(block, name).toContain('alt=""');
      expect(block, name).toContain(`width="${logo.width}"`);
      expect(block, name).toContain(`height="${logo.height}"`);
      expect(block, name).toContain('loading="lazy"');
      expect(block, name).toContain('decoding="async"');
      expect(block, name).toContain("mix-blend-multiply");
      expect(block, name).not.toMatch(/grayscale|opacity-/);
      expect(block.replace(/<[^>]+>/g, "").trim(), name).toBe(name);
    }
  });

  it("falls back to a text-only cell for M.S.L Industries", () => {
    expect(brandLogos[TEXT_ONLY_NAME]).toBeUndefined();
    const block = itemBlocks[BRAND_NAMES.indexOf(TEXT_ONLY_NAME)] ?? "";
    expect(block).not.toContain("<img");
    expect(block).toContain(TEXT_ONLY_NAME);
    expect(block).toContain("font-semibold");
  });
});
