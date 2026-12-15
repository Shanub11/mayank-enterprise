import { MessageCircle } from "lucide-react";
import { business } from "../../config/business";
import { buildGeneralEnquiryText, buildMailtoHref, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { ContactForm } from "../enquiry/ContactForm";

const contactLinkClass = "underline underline-offset-2";

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-section-mobile md:scroll-mt-20 md:py-section-desktop"
    >
      <h2 id="contact-heading" tabIndex={-1}>
        Contact
      </h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <address className="not-italic">
            {business.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-4 block">
              {business.phones.map((phone) => (
                <span key={phone.number} className="block">
                  {phone.label}:{" "}
                  <a href={telHref(phone.number)} className={contactLinkClass}>
                    {phone.number}
                  </a>
                </span>
              ))}
            </span>
            <span className="mt-4 block">
              Email:{" "}
              <a href={buildMailtoHref(business.email)} className={contactLinkClass}>
                {business.email}
              </a>
            </span>
            <span className="mt-1 block">
              GSTIN: <span className="spec-values">{business.gstin}</span>
            </span>
          </address>

          {whatsappUrl && (
            <p className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-control bg-gold px-5 font-medium text-forest-deep"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Enquire on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          )}
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
