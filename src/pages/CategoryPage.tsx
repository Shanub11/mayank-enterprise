import { useParams } from "react-router-dom";
import { ProductGrid } from "../components/products/ProductGrid";
import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { getProductCategory, getProductsByCategory, validateCatalogue } from "../lib/catalogue";

export function CategoryPage() {
  const { categorySlug = "" } = useParams();
  const category = getProductCategory(categorySlug);
  usePageMeta(
    category ? `${category.name} — Mayank Enterprise` : "Page not found — Mayank Enterprise",
    category
      ? `${category.description} Supplied by Mayank Enterprise, GIDC, Vapi.`
      : "This page does not exist. Return to the Mayank Enterprise home page or product list.",
  );

  if (!category) return <NotFoundNotice kind="page" />;

  validateCatalogue(products);
  const list = getProductsByCategory(products, category.slug);
  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
      <h1 tabIndex={-1}>{category.name}</h1>
      <p className="mt-3 text-md">{category.description}</p>
      <ProductGrid products={list} />
    </div>
  );
}
