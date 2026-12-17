import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Page not found — Mayank Enterprise";
const DESCRIPTION =
  "This page does not exist. Return to the Mayank Enterprise home page or product list.";

export function NotFoundPage() {
  usePageMeta(TITLE, DESCRIPTION);
  return <NotFoundNotice kind="page" />;
}
