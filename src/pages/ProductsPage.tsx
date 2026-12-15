import { ProductGrid } from "../components/products/ProductGrid";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Products — Mayank Enterprise";
const DESCRIPTION =
  "Browse industrial hardware, welding consumables, safety accessories and power tools supplied by Mayank Enterprise in GIDC, Vapi.";

export function ProductsPage() {
  usePageMeta(TITLE, DESCRIPTION);
  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
      <h1 tabIndex={-1}>Products</h1>
      <ProductGrid products={products} />
    </div>
  );
}
