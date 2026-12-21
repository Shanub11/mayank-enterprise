import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Reads the colour tokens from the theme file and checks the contrast pairs
 * used by the interface. WCAG 2.x relative luminance, done here so the test
 * has no dependency.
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

/** foreground, background, minimum. */
const PAIRS: readonly { foreground: string; background: string; minimum: number }[] = [
  // Text on light grounds
  { foreground: "ink", background: "paper", minimum: 4.5 },
  { foreground: "ink", background: "surface", minimum: 4.5 },
  { foreground: "ink", background: "raised", minimum: 4.5 },
  { foreground: "ink", background: "tint", minimum: 4.5 },
  { foreground: "muted", background: "paper", minimum: 4.5 },
  { foreground: "muted", background: "surface", minimum: 4.5 },
  { foreground: "muted", background: "raised", minimum: 4.5 },
  { foreground: "muted", background: "tint", minimum: 4.5 },
  { foreground: "error", background: "surface", minimum: 4.5 },
  // Text on ink surfaces
  { foreground: "on-ink", background: "ink", minimum: 4.5 },
  { foreground: "on-ink-muted", background: "ink", minimum: 4.5 },
  { foreground: "accent-light", background: "ink", minimum: 4.5 },
  { foreground: "accent-light", background: "ink-hover", minimum: 4.5 },
  // Text on the contact card surfaces
  { foreground: "on-ink", background: "contact-frame", minimum: 4.5 },
  { foreground: "on-ink", background: "contact-panel", minimum: 4.5 },
  { foreground: "on-ink-muted", background: "contact-frame", minimum: 4.5 },
  { foreground: "on-ink-muted", background: "contact-panel", minimum: 4.5 },
  { foreground: "accent-light", background: "contact-frame", minimum: 4.5 },
  { foreground: "accent-light", background: "contact-panel", minimum: 4.5 },
  // Button text on fills
  { foreground: "surface", background: "accent", minimum: 4.5 },
  { foreground: "surface", background: "accent-hover", minimum: 4.5 },
  { foreground: "surface", background: "ink", minimum: 4.5 },
  { foreground: "surface", background: "ink-hover", minimum: 4.5 },
  { foreground: "surface", background: "ink-pressed", minimum: 4.5 },
  { foreground: "ink", background: "accent", minimum: 3 },
  // Non-text boundaries and focus rings (3:1)
  { foreground: "edge", background: "paper", minimum: 3 },
  { foreground: "edge", background: "surface", minimum: 3 },
  { foreground: "control-border", background: "surface", minimum: 3 },
  { foreground: "ink", background: "paper", minimum: 3 },
  { foreground: "surface", background: "ink", minimum: 3 },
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
