import { EnquiryView } from "../components/enquiry/EnquiryView";
import { usePageMeta } from "../hooks/usePageMeta";

const TITLE = "Your enquiry list — Mayank Enterprise";
const DESCRIPTION =
  "Review your enquiry list and send one enquiry to Mayank Enterprise by WhatsApp or email.";

export function EnquiryPage() {
  usePageMeta(TITLE, DESCRIPTION);
  return <EnquiryView />;
}
