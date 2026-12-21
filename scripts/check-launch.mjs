import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadSiteData } from "./load-site-data.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const publicDir = resolve(root, "public");
const distDir = resolve(root, "dist");
const { business, site, categories, products } = await loadSiteData();
const results = [];

function check(label, passed, details = "", skipped = false) {
  results.push({ label, passed, details, skipped });
}

const parsedSiteUrl =
  business.siteUrl && URL.canParse(business.siteUrl) ? new URL(business.siteUrl) : null;
check(
  "Production siteUrl is configured as HTTPS",
  parsedSiteUrl?.protocol === "https:",
  business.siteUrl || "siteUrl is empty (TODO(confirm))",
  !business.siteUrl,
);
check(
  "WhatsApp number contains 8 to 15 digits",
  /^\d{8,15}$/.test(business.whatsappNumber),
  business.whatsappNumber,
);

for (const directory of [publicDir, distDir]) {
  if (!existsSync(directory)) {
    check(`No example.com in ${directory === publicDir ? "public" : "dist"}`, false, "directory missing");
    continue;
  }
  const matches = [...allFiles(directory)].filter((path) =>
    readFileSync(path, "utf8").includes("example.com"),
  );
  check(
    `No example.com in ${directory === publicDir ? "public" : "dist"}`,
    matches.length === 0,
    matches.map((path) => path.slice(root.length + 1)).join(", "),
  );
}

const heroSuffixes = ["-800.webp", "-1200.webp", "-1600.webp", "-1200.jpg"];
const heroFiles = site.heroImage
  ? heroSuffixes.map((suffix) => `${site.heroImage.src}${suffix}`)
  : [];
const missingHeroFiles = heroFiles.filter(
  (reference) => !imageCandidates(reference).some(existsSync),
);
check(
  "Hero image files exist for the configured base path",
  missingHeroFiles.length === 0,
  site.heroImage
    ? missingHeroFiles.join(", ") || `${heroFiles.length} hero files checked`
    : "heroImage not set",
);

const imageReferences = [
  ...categories.flatMap((category) => (category.image ? [category.image.src] : [])),
  ...products.flatMap((product) => product.images.map((image) => image.src)),
];
let allImagesExist = true;
const missingImages = [];
for (const reference of imageReferences) {
  const paths = imageCandidates(reference);
  if (!paths.some(existsSync)) {
    allImagesExist = false;
    missingImages.push(reference);
  }
}
check(
  "Every configured and catalogue image exists",
  allImagesExist,
  missingImages.join(", ") || `${imageReferences.length} image references checked`,
);
check(
  "Open Graph image exists",
  existsSync(resolve(publicDir, "images", "og-image.jpg")),
  "public/images/og-image.jpg",
);

for (const filename of ["robots.txt", "sitemap.xml"]) {
  const skipped = filename === "sitemap.xml" && !business.siteUrl;
  check(
    `${filename} exists after build`,
    existsSync(resolve(distDir, filename)),
    skipped ? "skipped: siteUrl is empty (TODO(confirm))" : `dist/${filename}`,
    skipped,
  );
}

console.log("Launch check results:");
for (const result of results) {
  const status = result.skipped ? "SKIP" : result.passed ? "PASS" : "FAIL";
  console.log(`${status} ${result.label}${result.details ? ` - ${result.details}` : ""}`);
}
const failures = results.filter((result) => !result.passed && !result.skipped).length;
const skipped = results.filter((result) => result.skipped).length;
console.log(
  `${results.length - failures - skipped}/${results.length} checks passed; ${failures} failed, ${skipped} skipped.`,
);
if (failures > 0) process.exitCode = 1;

function* allFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      yield* allFiles(path);
    } else {
      yield path;
    }
  }
}

function imageCandidates(reference) {
  const relativePath = reference.replace(/^\/+/, "");
  const direct = resolve(publicDir, relativePath);
  return [direct, resolve(root, relativePath)];
}
