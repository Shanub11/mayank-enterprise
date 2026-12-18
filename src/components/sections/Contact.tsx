import { MessageCircle } from "lucide-react";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildMailtoHref, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { ContactForm } from "../enquiry/ContactForm";
import { SectionHeader } from "./SectionHeader";

const contactLinkClass =
  "text-navy underline underline-offset-2 transition-colors duration-150 hover:text-rust";

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-page scroll-mt-20 px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <SectionHeader
        headingId="contact-heading"
        title="Contact"
        description="For quotations, send your product list or bill of materials by WhatsApp or email."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <address className="not-italic">
            <dl className="m-0 divide-y divide-line border-y border-line">
              <div className="py-3">
                <dt className="text-sm text-muted">Address</dt>
                <dd className="mt-1 text-base text-ink">
                  {business.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              {business.phones.map((phone) => (
                <div key={phone.number} className="py-3">
                  <dt className="text-sm text-muted">{phone.label}</dt>
                  <dd className="mt-1 text-base text-ink">
                    <a href={telHref(phone.number)} className={contactLinkClass}>
                      {formatPhoneNumber(phone.number)}
                    </a>
                  </dd>
                </div>
              ))}
              <div className="py-3">
                <dt className="text-sm text-muted">Email</dt>
                <dd className="mt-1 text-base text-ink">
                  <a href={buildMailtoHref(business.email)} className={contactLinkClass}>
                    {business.email}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-sm text-muted">GSTIN</dt>
                <dd className="spec-values mt-1 text-base text-ink">{business.gstin}</dd>
              </div>
            </dl>
          </address>

          {whatsappUrl && (
            <p className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-control bg-rust px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark"
              >
                <MessageCircle aria-hidden="true" className="size-4" />
                Enquire on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
