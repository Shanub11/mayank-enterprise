import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Reads the colour tokens from the theme file and checks the contrast pairs
 * that docs/DESIGN.md section 3 requires. WCAG 2.x relative luminance, done here
 * on purpose so the test has no dependency.
 */

const themePath = resolve(process.cwd(), "src/styles/theme.css");

function readColourTokens(css: string): Map<string, string> {
  const tokens = new Map<string, string>();
  const pattern = /--color-([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g;
  for (const match of css.matchAll(pattern)) {
    const name = match[1];
    const value = match[2];
    if (name && value) {
      tokens.set(name, value.toLowerCase());
    }
  }
  return tokens;
}

function channelToLinear(value: number): number {
  const sRGB = value / 255;
  return sRGB <= 0.03928 ? sRGB / 12.92 : ((sRGB + 0.055) / 1.055) ** 2.4;
}

function relativeLuminance(hex: string): number {
  const r = Number.parseInt(hex.slice(1, 3), 16);
  const g = Number.parseInt(hex.slice(3, 5), 16);
  const b = Number.parseInt(hex.slice(5, 7), 16);
  return (
    0.2126 * channelToLinear(r) + 0.7152 * channelToLinear(g) + 0.0722 * channelToLinear(b)
  );
}

function contrastRatio(a: string, b: string): number {
  const light = Math.max(relativeLuminance(a), relativeLuminance(b));
  const dark = Math.min(relativeLuminance(a), relativeLuminance(b));
  return (light + 0.05) / (dark + 0.05);
}

/** foreground, background, minimum. White text is the surface token (#FFFFFF). */
const PAIRS: readonly { foreground: string; background: string; minimum: number }[] = [
  { foreground: "ink", background: "galvanised", minimum: 4.5 },
  { foreground: "ink", background: "surface", minimum: 4.5 },
  { foreground: "muted", background: "galvanised", minimum: 4.5 },
  { foreground: "muted", background: "surface", minimum: 4.5 },
  { foreground: "muted", background: "plate", minimum: 4.5 },
  { foreground: "surface", background: "brand", minimum: 4.5 },
  { foreground: "ink", background: "stencil", minimum: 4.5 },
  { foreground: "brand", background: "galvanised", minimum: 4.5 },
  { foreground: "edge", background: "surface", minimum: 3 },
  { foreground: "stencil", background: "brand", minimum: 3 },
  { foreground: "brand", background: "surface", minimum: 3 },
];

const tokens = readColourTokens(readFileSync(themePath, "utf8"));

describe("theme colour contrast", () => {
  it("defines every colour token it checks", () => {
    const needed = new Set(PAIRS.flatMap((pair) => [pair.foreground, pair.background]));
    for (const name of needed) {
      expect(tokens.get(name), `--color-${name} not found in theme.css`).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  for (const { foreground, background, minimum } of PAIRS) {
    it(`${foreground} on ${background} reaches ${minimum}:1`, () => {
      const fg = tokens.get(foreground);
      const bg = tokens.get(background);
      expect(fg).toBeDefined();
      expect(bg).toBeDefined();
      const ratio = contrastRatio(fg as string, bg as string);
      expect(ratio).toBeGreaterThanOrEqual(minimum);
    });
  }
});
