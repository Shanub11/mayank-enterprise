import { Catalog } from "../components/catalogue/Catalog";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Products — Mayank Enterprise";
const DESCRIPTION =
  "Browse industrial hardware, welding consumables, safety accessories and power tools supplied by Mayank Enterprise in GIDC, Vapi.";

export function ProductsPage() {
  usePageMeta(TITLE, DESCRIPTION);
  return <Catalog />;
}
