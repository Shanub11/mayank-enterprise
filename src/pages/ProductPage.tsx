import { useParams } from "react-router-dom";
import { ProductView } from "../components/products/ProductView";
import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { products } from "../data/products";
import { usePageMeta } from "../hooks/usePageMeta";
import { getProductBySlug } from "../lib/catalogue";
import { NOT_FOUND_META, getProductMeta } from "../lib/pageMeta";

export function ProductPage() {
  const { slug = "" } = useParams();
  const product = getProductBySlug(products, slug);
  usePageMeta(product ? getProductMeta(product) : NOT_FOUND_META);

  if (!product) return <NotFoundNotice kind="product" />;
  return <ProductView key={product.id} product={product} />;
}
