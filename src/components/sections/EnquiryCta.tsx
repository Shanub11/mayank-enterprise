import { ClipboardList, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { business } from "../../config/business";
import { buildGeneralEnquiryText, buildWhatsAppUrl } from "../../lib/enquiry";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

/** Contained ink band leading to the enquiry list and WhatsApp draft. */
export function EnquiryCta() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <Section
      labelledBy="enquiry-cta-heading"
      background="paper"
      borderTop={false}
      padding="none"
    >
      <div className="on-ink-surface flex flex-col items-start gap-6 rounded-card bg-ink p-10 text-surface lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="min-w-0">
          <h2 id="enquiry-cta-heading" tabIndex={-1} className="text-surface">
            Send one enquiry for all your items
          </h2>
          <p className="mt-2 text-base leading-ui text-on-ink-muted">
            Add products to your enquiry list and send them to us in one message by WhatsApp or
            email.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 lg:w-auto lg:shrink-0 lg:flex-row lg:items-center">
          <Link
            to="/enquiry"
            className={buttonClass("primary-inverse", {
              shape: "soft",
              className: "w-full lg:w-auto",
            })}
          >
            <ClipboardList aria-hidden="true" className="size-5" />
            Open enquiry list
          </Link>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("accent", {
                shape: "soft",
                className: "w-full lg:w-auto",
              })}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              Enquire on WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
