import { createServer } from "vite";

export async function loadSiteData() {
  const vite = await createServer({
    configFile: "vite.config.ts",
    server: { middlewareMode: true },
    appType: "custom",
  });

  try {
    const [businessModule, siteModule, categoryModule, productModule] = await Promise.all([
      vite.ssrLoadModule("/src/config/business.ts"),
      vite.ssrLoadModule("/src/config/site.ts"),
      vite.ssrLoadModule("/src/data/categories.ts"),
      vite.ssrLoadModule("/src/data/products.ts"),
    ]);

    return {
      business: businessModule.business,
      site: siteModule.site,
      categories: categoryModule.productCategories,
      products: productModule.products,
    };
  } finally {
    await vite.close();
  }
}
