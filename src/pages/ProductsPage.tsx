import { Catalog } from "../components/catalogue/Catalog";
import { usePageMeta } from "../hooks/usePageMeta";
import { PRODUCTS_META } from "../lib/pageMeta";

export function ProductsPage() {
  usePageMeta(PRODUCTS_META);
  return <Catalog />;
}
