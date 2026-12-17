import { useParams } from "react-router-dom";
import { ProductView } from "../components/products/ProductView";
import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { getProductBySlug } from "../lib/catalogue";

export function ProductPage() {
  const { slug = "" } = useParams();
  const product = getProductBySlug(products, slug);
  usePageMeta(
    product ? `${product.name} — Mayank Enterprise` : "Product not found — Mayank Enterprise",
    product
      ? `${product.name}: ${product.shortDescription}. Mayank Enterprise, GIDC, Vapi.`
      : "This product is not in the catalogue. Check the product list for similar items.",
  );

  if (!product) return <NotFoundNotice kind="product" />;
  return <ProductView key={product.id} product={product} />;
}
