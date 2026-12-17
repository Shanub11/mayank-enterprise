import { NotFoundNotice } from "../components/ui/NotFoundNotice";
import { usePageMeta } from "../hooks/usePageMeta";
import { NOT_FOUND_META } from "../lib/pageMeta";

export function NotFoundPage() {
  usePageMeta(NOT_FOUND_META);
  return <NotFoundNotice kind="page" />;
}
