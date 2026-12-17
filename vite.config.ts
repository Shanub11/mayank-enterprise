import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { business } from "./src/config/business.ts";

function seoTags(): { name: string; transformIndexHtml: (html: string) => string } {
  return {
    name: "seo-tags",
    transformIndexHtml(html) {
      const baseUrl = business.siteUrl.replace(/\/+$/, "");
      const dynamicTags = baseUrl
        ? [
            `<meta property="og:image" content="${baseUrl}/images/og-image.jpg" />`,
            '<meta property="og:image:alt" content="Welder working on industrial pipework" />',
          ].join("\n    ")
        : "";
      const withTags = html.replace(
        "<!-- SEO URLs and the absolute social image are injected from business.siteUrl at build time. -->",
        dynamicTags,
      );
      const schemaPattern = /(<script id="local-business-schema" type="application\/ld\+json">)([\s\S]*?)(<\/script>)/;
      return withTags.replace(schemaPattern, (_match, opening: string, rawSchema: string, closing: string) => {
        const schema: Record<string, unknown> = JSON.parse(rawSchema);
        schema.name = business.name;
        schema.telephone = business.phones.map((phone) => phone.number);
        schema.email = business.email;
        schema.address = { "@type": "PostalAddress", ...business.address };
        if (baseUrl) {
          schema.url = baseUrl;
          schema.image = `${baseUrl}/images/og-image.jpg`;
        } else {
          delete schema.url;
          delete schema.image;
        }
        return `${opening}${JSON.stringify(schema).replace(/</g, "\\u003c")}${closing}`;
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoTags()],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
