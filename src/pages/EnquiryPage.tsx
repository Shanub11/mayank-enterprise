import { EnquiryView } from "../components/enquiry/EnquiryView";
import { usePageMeta } from "../hooks/usePageMeta";
import { ENQUIRY_META } from "../lib/pageMeta";

export function EnquiryPage() {
  usePageMeta(ENQUIRY_META);
  return <EnquiryView />;
}
