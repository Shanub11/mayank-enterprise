import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "./config/business";

const ROOT = resolve(process.cwd());
const vercel = JSON.parse(readFileSync(resolve(ROOT, "vercel.json"), "utf8")) as {
  headers: { source: string; headers: { key: string; value: string }[] }[];
};
const netlifyHeaders = readFileSync(resolve(ROOT, "public/_headers"), "utf8");

function headerBlockMap(text: string): Map<string, Record<string, string>> {
  const blocks = new Map<string, Record<string, string>>();
  let currentPath = "";
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (!/^\s/.test(line)) {
      currentPath = line.trim();
      blocks.set(currentPath, {});
      continue;
    }
    const match = line.trim().match(/^([^:]+):\s*(.*)$/);
    const headers = blocks.get(currentPath);
    if (match && headers) {
      headers[match[1]] = match[2];
    }
  }
  return blocks;
}

describe("SEO and hosting configuration", () => {
  it("keeps the security and cache header sets identical on Vercel and Netlify", () => {
    const netlify = headerBlockMap(netlifyHeaders);
    const vercelGlobal = vercel.headers.find((rule) => rule.source === "/(.*)");
    const vercelAssets = vercel.headers.find((rule) => rule.source === "/assets/(.*)");
    const vercelImages = vercel.headers.find((rule) => rule.source === "/images/(.*)");
    if (!vercelGlobal || !vercelAssets || !vercelImages) {
      throw new Error("Missing Vercel global or cache header rule.");
    }

    const global = Object.fromEntries(vercelGlobal.headers.map(({ key, value }) => [key, value]));
    const assets = Object.fromEntries(vercelAssets.headers.map(({ key, value }) => [key, value]));
    const images = Object.fromEntries(vercelImages.headers.map(({ key, value }) => [key, value]));

    expect(netlify.get("/*")).toEqual(global);
    expect(netlify.get("/assets/*")).toEqual(assets);
    expect(netlify.get("/images/*")).toEqual(images);
    expect(global["Content-Security-Policy"]).toBe(
      "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
    );
    expect(assets["Cache-Control"]).toBe("public, max-age=31536000, immutable");
    expect(images["Cache-Control"]).toBe("public, max-age=86400");
  });

  it("contains valid LocalBusiness JSON-LD with only confirmed business facts", () => {
    const html = readFileSync(resolve(ROOT, "index.html"), "utf8");
    const match = html.match(
      /<script id="local-business-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    if (!match) throw new Error("LocalBusiness JSON-LD script is missing.");
    const schema = JSON.parse(match[1]) as Record<string, unknown>;
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("LocalBusiness");
    expect(schema.name).toBe(business.name);
    expect(schema.telephone).toEqual(business.phones.map((phone) => phone.number));
    expect(schema.email).toBe(business.email);
    expect(schema.address).toEqual({
      "@type": "PostalAddress",
      ...business.address,
    });
    expect(schema).not.toHaveProperty("openingHours");
    expect(schema).not.toHaveProperty("aggregateRating");
    expect(schema).not.toHaveProperty("priceRange");
    if (!business.siteUrl) {
      expect(schema).not.toHaveProperty("url");
      expect(schema).not.toHaveProperty("image");
    }
  });

  it("has the static Open Graph and Twitter card tags", () => {
    const html = readFileSync(resolve(ROOT, "index.html"), "utf8");
    for (const tag of [
      '<meta property="og:type" content="website" />',
      '<meta property="og:site_name" content="Mayank Enterprise" />',
      '<meta property="og:locale" content="en_IN" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ]) {
      expect(html).toContain(tag);
    }
  });
});
