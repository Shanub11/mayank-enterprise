import { useParams } from "react-router-dom";
import { Catalog } from "../components/catalogue/Catalog";
import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { usePageMeta } from "../hooks/usePageMeta";
import { getProductCategory } from "../lib/catalogue";
import { NOT_FOUND_META, getCategoryMeta } from "../lib/pageMeta";

export function CategoryPage() {
  const { categorySlug = "" } = useParams();
  const category = getProductCategory(categorySlug);
  usePageMeta(category ? getCategoryMeta(category) : NOT_FOUND_META);

  if (!category) return <NotFoundNotice kind="page" />;
  return <Catalog presetCategory={category} />;
}
