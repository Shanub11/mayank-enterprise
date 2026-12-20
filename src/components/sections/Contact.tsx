import { MessageCircle } from "lucide-react";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildMailtoHref, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { ContactForm } from "../enquiry/ContactForm";
import { buttonClass, inlineLinkClass } from "../ui/Button";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

const contactLinkClass = inlineLinkClass;

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <Section id="contact" labelledBy="contact-heading" background="paper" borderTop={false}>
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
                <dt className="text-meta text-muted">Address</dt>
                <dd className="mt-1 text-base text-ink">
                  {business.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
              {business.phones.map((phone) => {
                const formatted = formatPhoneNumber(phone.number);
                return (
                  <div key={phone.number} className="py-3">
                    <dt className="text-meta text-muted">{phone.label}</dt>
                    <dd className="mt-1 text-base text-ink">
                      <a
                        href={telHref(phone.number)}
                        aria-label={`Call ${formatted}`}
                        className={`${contactLinkClass} spec-values`}
                      >
                        {formatted}
                      </a>
                    </dd>
                  </div>
                );
              })}
              <div className="py-3">
                <dt className="text-meta text-muted">Email</dt>
                <dd className="mt-1 text-base text-ink">
                  <a href={buildMailtoHref(business.email)} className={contactLinkClass}>
                    {business.email}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="text-meta text-muted">GSTIN</dt>
                <dd className="mt-1 text-base text-ink">
                  <span className="spec-values">{business.gstin}</span>
                </dd>
              </div>
            </dl>
          </address>

          {whatsappUrl && (
            <p className="mt-6 max-w-none">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("primary", { className: "w-full lg:w-auto" })}
              >
                <MessageCircle aria-hidden="true" className="size-5" />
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
    </Section>
  );
}
