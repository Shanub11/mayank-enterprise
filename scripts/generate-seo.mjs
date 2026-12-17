import { existsSync } from "node:fs";
import { mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadSiteData } from "./load-site-data.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const publicDir = resolve(root, "public");
const { business, categories, products } = await loadSiteData();
const siteUrl = business.siteUrl.replace(/\/+$/, "");

await mkdir(publicDir, { recursive: true });
await writeFile(resolve(publicDir, "robots.txt"), "User-agent: *\nAllow: /\n");

if (!siteUrl) {
  const sitemapPath = resolve(publicDir, "sitemap.xml");
  if (existsSync(sitemapPath)) await rm(sitemapPath);
  console.warn("SEO warning: business.siteUrl is empty; skipped sitemap.xml and omitted the Sitemap line from robots.txt.");
  process.exitCode = 0;
} else {
  const routes = [
    "/",
    "/products",
    ...categories.map((category) => `/products/${category.slug}`),
    ...products.map((product) => `/product/${product.slug}`),
  ];
  const entries = routes
    .map((route) => `  <url><loc>${escapeXml(`${siteUrl}${route}`)}</loc></url>`)
    .join("\n");
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(resolve(publicDir, "sitemap.xml"), sitemap);
  await writeFile(
    resolve(publicDir, "robots.txt"),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
  console.info(`SEO generated: ${routes.length} sitemap routes at ${siteUrl}/sitemap.xml.`);
}

function escapeXml(value) {
  return value.replace(/[<>&'"]/g, (character) => {
    const entities = { "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" };
    return entities[character];
  });
}
