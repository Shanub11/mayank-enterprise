import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { EnquiryProvider } from "../../state/EnquiryContext";
import { createFakeStorage, fixtureProducts, plainProduct, quantityProduct } from "../../test/fixtures";
import type { Product } from "../../types";
import { ProductCard } from "./ProductCard";

function renderCard(product: Product = quantityProduct, stored: string | null = null): string {
  return renderToStaticMarkup(
    createElement(
      MemoryRouter,
      null,
      createElement(
        EnquiryProvider,
        { catalogue: fixtureProducts, storage: createFakeStorage(stored), children: null },
        createElement(ProductCard, { product }),
      ),
    ),
  );
}

function controls(html: string): string[] {
  return [...html.matchAll(/<(?:button|a)\b[^>]*>([\s\S]*?)<\/(?:button|a)>/g)].map((match) =>
    match[1].replace(/<[^>]+>/g, "").trim(),
  );
}

describe("ProductCard", () => {
  it("renders a stacked card with a 4:3 paper image frame and 12px padding", () => {
    const html = renderCard();
    expect(html).toContain("flex h-full w-full flex-col");
    expect(html).toContain("rounded-md border border-line bg-surface p-3");
    expect(html).toContain(
      'class="size-24 shrink-0 overflow-hidden rounded-md bg-paper p-4 md:aspect-[4/3] md:h-auto md:w-full"',
    );
    expect(html).not.toContain("min-[480px]:flex-col");
    expect(html).not.toContain("layout=");
    expect(html).not.toContain("focus-within:border");
    expect(html).toContain("pointer-fine:hover:border-ink");
  });

  it("renders the mobile row structure with a 96px thumbnail beside the text", () => {
    const html = renderCard();
    expect(html).toContain('class="flex gap-3 md:block"');
    expect(html).toContain('class="flex min-w-0 flex-1 flex-col md:mt-3"');
    expect(html).toContain("truncate text-sm text-muted");
    expect(html).toContain("line-clamp-2");
  });

  it("shows the category placeholder on the paper frame with no inner tinted box", () => {
    const html = renderCard();
    expect(html).not.toContain("<img");
    expect(html).not.toContain("Photo not yet available");
    expect(html).not.toContain("bg-tint");
    expect(html).not.toContain("bg-raised");
    expect(html).toContain("bg-paper");
    expect(html).toContain("size-10 text-ink opacity-40");
    expect(html).toContain("<svg");
  });

  it("renders the photo with contain fit and lazy loading when a product has one", () => {
    const withImage: Product = {
      ...plainProduct,
      images: [{ src: "/images/hex-bolts.webp", alt: "Zinc-plated hex bolts" }],
    };
    const html = renderCard(withImage);
    expect(html).toContain('src="/images/hex-bolts.webp"');
    expect(html).toContain('alt="Zinc-plated hex bolts"');
    expect(html).toContain('width="800"');
    expect(html).toContain('height="600"');
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('decoding="async"');
    expect(html).toContain("size-full object-contain");
    expect(html).not.toContain("photo-grade");
  });

  it("renders two equal-width actions in one bottom row with accessible names", () => {
    const html = renderCard();
    expect(html).toContain(
      "grid grid-cols-[repeat(auto-fit,minmax(8.25rem,1fr))] gap-2 pt-3",
    );
    expect(html).toContain("rounded-sm");
    expect(html).toContain("h-11");
    expect(html).not.toContain("lucide-arrow-right");
    expect(controls(html)).toEqual([
      "View details for Grinding discs, 100 mm",
      "Add to enquiry: Grinding discs, 100 mm",
    ]);
  });

  it("shows the remove and quantity controls when the product is already in the list", () => {
    const html = renderCard(
      quantityProduct,
      JSON.stringify({ version: 1, items: [{ productId: "grinding-discs", quantity: 2 }] }),
    );
    expect(html).toContain("In your enquiry list");
    expect(html).toContain("border-ink bg-transparent");
    expect(html).not.toContain("bg-accent");
    expect(html).not.toContain("bg-rust");
    expect(html).toContain("Remove");
    expect(html).toContain("Quantity");
    expect(html).toContain('value="2"');
  });
});
