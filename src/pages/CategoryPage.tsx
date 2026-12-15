import { useParams } from "react-router-dom";
import { Catalog } from "../components/catalogue/Catalog";
import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { usePageMeta } from "../hooks/usePageMeta";
import { getProductCategory } from "../lib/catalogue";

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
  return <Catalog presetCategory={category} />;
}
