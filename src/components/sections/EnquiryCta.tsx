import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "../../config/business";
import { buildGeneralEnquiryText, buildWhatsAppUrl } from "../../lib/enquiry";

/** Full-width navy band leading to the enquiry list and WhatsApp draft. */
export function EnquiryCta() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <section aria-labelledby="enquiry-cta-heading" className="bg-navy text-surface">
      <div className="mx-auto flex max-w-page flex-col items-start gap-6 px-gutter-sm py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <h2
            id="enquiry-cta-heading"
            tabIndex={-1}
            className="text-[1.5rem] font-semibold leading-heading text-surface"
          >
            Send one enquiry for all your items
          </h2>
          <p className="mt-2 text-base leading-ui text-footer-muted">
            Add products to your enquiry list and send them to us in one message by WhatsApp or email.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Link
            to="/enquiry"
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-rust px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark"
          >
            Open enquiry list
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-surface px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-navy-light"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              Enquire on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
