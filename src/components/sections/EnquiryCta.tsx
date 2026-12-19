import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "../../config/business";
import { buildGeneralEnquiryText, buildWhatsAppUrl } from "../../lib/enquiry";
import { buttonClass } from "../ui/Button";

/** Full-width navy band leading to the enquiry list and WhatsApp draft. */
export function EnquiryCta() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <section aria-labelledby="enquiry-cta-heading" className="bg-navy text-surface">
      <div className="mx-auto flex max-w-page flex-col items-start gap-6 px-gutter-sm py-section-mobile md:flex-row md:items-center md:justify-between md:py-section-desktop">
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
            className={buttonClass("primary-inverse")}
          >
            Open enquiry list
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("secondary-inverse")}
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
