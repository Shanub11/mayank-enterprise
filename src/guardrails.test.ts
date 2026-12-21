import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { describe, expect, it } from "vitest";

interface Rule {
  name: string;
  pattern: RegExp;
}

const RULES: readonly Rule[] = [
  { name: "hex colour", pattern: /#[0-9a-fA-F]{3,8}\b/g },
  { name: "gradient", pattern: /gradient/i },
  { name: "gradient utility", pattern: /bg-(?:linear|radial|conic)/g },
  { name: "backdrop utility", pattern: /backdrop-/g },
  { name: "blur", pattern: /\bblur/g },
  { name: "animation utility", pattern: /animate-/g },
  { name: "uppercase text", pattern: /\buppercase\b/g },
  { name: "mono or serif font", pattern: /font-(?:mono|serif)/g },
  {
    name: "radius outside tokens",
    pattern: /\brounded(?!-(?:sm|md|plate|control|frame|none|card|panel|field))\b/g,
  },
  { name: "shadow outside tokens", pattern: /shadow-(?!overlay|none|card)/g },
  { name: "unsafe html or new Function", pattern: /dangerouslySetInnerHTML|new Function/g },
  { name: "eval", pattern: /\beval\(/g },
  { name: "console log", pattern: /console\.(?:log|debug)/g },
  // © and ® are typographic symbols, not emoji, so the emoji rule skips them.
  { name: "emoji", pattern: /(?![\u00A9\u00AE])\p{Extended_Pictographic}/gu },
  { name: "arrow or middot", pattern: /[→·]/g },
  {
    name: "default palette colour",
    pattern:
      /\b(?:bg|text|border|ring|outline|fill|stroke|divide|decoration|accent|caret|from|via|to)-(?:slate|gray|grey|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)\b/g,
  },
  { name: "colour function", pattern: /\b(?:rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|hwb)\(/g },
  { name: "inline style object", pattern: /\bstyle=\{\{/g },
  { name: "inline style string", pattern: /\bstyle="/g },
  { name: "animation duration", pattern: /\bduration-(?!75\b|100\b|120\b|150\b|200\b)\d+/g },
  { name: "animation delay", pattern: /\bdelay-/g },
  { name: "transition everything", pattern: /\btransition-all\b/g },
  { name: "transform utility", pattern: /\b(?:scale|rotate|skew)-/g },
  { name: "centred text", pattern: /\btext-center\b/g },
];

/** A line opts out only when it carries a reason after guardrail-allow:. */
const ALLOW_MARKER = /guardrail-allow:\s*[^\s*]/;

export interface Violation {
  file: string;
  line: number;
  rule: string;
  text: string;
}

/** Every guardrail hit in one file's text, with line numbers. */
export function scanText(text: string, file = "src/sample.tsx"): Violation[] {
  const violations: Violation[] = [];
  text.split(/\r?\n/).forEach((lineText, index) => {
    if (ALLOW_MARKER.test(lineText)) return;
    for (const rule of RULES) {
      rule.pattern.lastIndex = 0;
      if (rule.pattern.test(lineText)) {
        violations.push({ file, line: index + 1, rule: rule.name, text: lineText.trim() });
      }
    }
  });
  return violations;
}

const ROOT = resolve(process.cwd());
const SRC = join(ROOT, "src");

/** Every source file the guardrails apply to, as project-relative paths. */
function sourceFiles(directory: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      found.push(...sourceFiles(fullPath));
      continue;
    }
    if (!/\.(?:ts|tsx|css)$/.test(entry.name)) continue;
    if (/\.test\.tsx?$/.test(entry.name)) continue;
    const relativePath = relative(ROOT, fullPath).split(sep).join("/");
    if (relativePath.startsWith("src/test/")) continue;
    if (relativePath === "src/styles/theme.css") continue;
    found.push(relativePath);
  }
  return found;
}

describe("guardrails", () => {
  it("finds every guardrail hit in the source tree", () => {
    const files = sourceFiles(SRC);
    expect(files.length).toBeGreaterThan(5);

    const violations = files.flatMap((file) =>
      scanText(readFileSync(join(ROOT, file), "utf8"), file),
    );
    const report = violations.map(
      (violation) => `${violation.file}:${violation.line} ${violation.rule} ${violation.text}`,
    );
    expect(report).toEqual([]);
  });

  it("catches each rule on a sample line", () => {
    const samples: Record<string, string> = {
      "hex colour": '<div className="bg-[#123456]" />',
      gradient: '<div className="bg-gradient-to-r" />',
      "gradient utility": '<div className="bg-linear-45" />',
      "backdrop utility": '<div className="backdrop-blur-md" />',
      blur: '<div className="blur-sm" />',
      "animation utility": '<div className="animate-spin" />',
      "uppercase text": '<span className="uppercase" />',
      "mono or serif font": '<span className="font-mono" />',
      "radius outside tokens": '<div className="rounded-lg" />',
      "shadow outside tokens": '<div className="shadow-lg" />',
      "unsafe html or new Function": "dangerouslySetInnerHTML={{ __html: html }}",
      eval: 'eval("2 + 2")',
      "console log": 'console.log("debug")',
      emoji: 'alt="grinder 😀"',
      "arrow or middot": 'label="Bolts → nuts · washers"',
      "default palette colour": '<div className="bg-blue-500 text-white" />',
      "colour function": 'const tint = "rgb(31 61 53)";',
      "inline style object": '<div style={{ color: "red" }} />',
      "inline style string": '<div style="color: red" />',
      "animation duration": '<div className="duration-300" />',
      "animation delay": '<div className="delay-150" />',
      "transition everything": '<div className="transition-all" />',
      "transform utility": '<div className="scale-105" />',
      "centred text": '<p className="text-center" />',
    };

    for (const [rule, sample] of Object.entries(samples)) {
      const rules = scanText(sample).map((violation) => violation.rule);
      expect(rules, sample).toContain(rule);
    }
  });

  it("accepts the copyright and registered signs but not an emoji", () => {
    expect(scanText("© 2026 Mayank Enterprise")).toEqual([]);
    expect(scanText("Brand® pipe")).toEqual([]);
    expect(scanText("grinder 😀").map((violation) => violation.rule)).toContain("emoji");
  });

  it("flags a bare rounded utility", () => {
    expect(scanText('<div className="rounded" />')[0]?.rule).toBe("radius outside tokens");
  });

  it("does not read the radius rule inside a word", () => {
    expect(scanText("The plate is surrounded by weld.")).toEqual([]);
  });

  it("accepts the motion limits from the design rules", () => {
    expect(scanText('<a className="transition-colors duration-100" />')).toEqual([]);
    expect(scanText('<a className="transition-ui duration-120" />')).toEqual([]);
    expect(scanText('<a className="transition-colors duration-150" />')).toEqual([]);
    expect(scanText('<a className="transition-colors duration-200" />')).toEqual([]);
  });

  it("accepts the token utilities", () => {
        expect(scanText('<div className="rounded-sm rounded-md rounded-plate rounded-control rounded-frame rounded-none rounded-card rounded-panel rounded-field shadow-overlay shadow-none shadow-card" />'),
    ).toEqual([]);
  });

  it("reports the file and line of each hit", () => {
    const text = ["const ok = 1;", 'console.log("x");'].join("\n");
    expect(scanText(text, "src/demo.ts")).toEqual([
      { file: "src/demo.ts", line: 2, rule: "console log", text: 'console.log("x");' },
    ]);
  });

  it("allows a line that carries a reason", () => {
    const css = 'background: linear-gradient(red, blue); /* guardrail-allow: sample string */';
    expect(scanText(css)).toEqual([]);
    expect(scanText('const a = "rounded-lg"; // guardrail-allow: scanner sample')).toEqual([]);
  });

  it("needs a reason to allow a line", () => {
    expect(scanText('<div className="rounded-lg" /> /* guardrail-allow: */')).toHaveLength(1);
  });
});
