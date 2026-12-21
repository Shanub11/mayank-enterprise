import { Command, Mail, MapPin, MessageCircle, Smartphone } from "lucide-react";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildMailtoHref, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { ContactForm } from "../enquiry/ContactForm";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

const eyebrowClass =
  "text-meta font-semibold uppercase tracking-[0.08em] text-accent-light"; // guardrail-allow: short section eyebrow is uppercase, as in the supplied contact design.
const detailListClass =
  "mt-5 flex flex-col gap-0.5 text-sm lg:mt-6 lg:gap-4 lg:text-spec";
const detailRowClass = "flex gap-3";
const detailIconClass = "mt-0.5 hidden size-5 shrink-0 text-on-ink-muted lg:block";
const detailBodyClass = "flex min-w-0 flex-wrap items-center gap-x-1.5 lg:block";
const detailLabelClass = "text-on-ink-muted lg:block lg:text-meta";
const detailValueClass = "m-0 text-on-ink";
const contactLinkClass =
  "spec-values inline-flex min-h-11 items-center break-all text-on-ink underline-offset-[3px] transition-ui hover:underline focus-visible:underline lg:min-h-6";

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );

  return (
    <Section
      id="contact"
      labelledBy="contact-heading"
      background="paper"
      borderTop={false}
      padding="none"
      className="py-12 lg:py-18"
    >
      <div className="rounded-card bg-contact-frame p-4 shadow-card sm:p-5 lg:bg-contact-panel lg:p-10">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div className="on-ink-surface rounded-panel bg-contact-panel p-5 lg:rounded-none lg:bg-transparent lg:p-0">
            <p className={eyebrowClass}>Get in touch</p>
            <h2 id="contact-heading" tabIndex={-1} className="mt-2 text-surface">
              {business.name}
            </h2>
            <p className="mt-1.5 text-lede text-on-ink-muted lg:hidden">{business.businessType}</p>

            <address className="not-italic">
              <dl className={detailListClass}>
                <div className={detailRowClass}>
                  <MapPin aria-hidden="true" className={detailIconClass} />
                  <div className={detailBodyClass}>
                    <dt className={`${detailLabelClass} hidden lg:block`}>Address</dt>
                    <dd className={`${detailValueClass} flex flex-col`}>
                      {business.addressLines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className={detailRowClass}>
                  <Smartphone aria-hidden="true" className={detailIconClass} />
                  <div className={detailBodyClass}>
                    <dt className={`${detailLabelClass} hidden lg:block`}>Mobile</dt>
                    <dd className={detailValueClass}>
                      {business.phones.map((phone) => {
                        const formatted = formatPhoneNumber(phone.number);
                        return (
                          <span key={phone.number} className="block">
                            <span className="text-on-ink-muted lg:hidden">{phone.label}: </span>
                            <a
                              href={telHref(phone.number)}
                              aria-label={`Call ${formatted}`}
                              className={contactLinkClass}
                            >
                              {formatted}
                            </a>
                          </span>
                        );
                      })}
                    </dd>
                  </div>
                </div>

                <div className={detailRowClass}>
                  <Mail aria-hidden="true" className={detailIconClass} />
                  <div className={detailBodyClass}>
                    <dt className={detailLabelClass}>
                      <span className="lg:hidden">Email: </span>
                      <span className="hidden lg:inline">Email</span>
                    </dt>
                    <dd className={detailValueClass}>
                      <a href={buildMailtoHref(business.email)} className={contactLinkClass}>
                        {business.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className={detailRowClass}>
                  <Command aria-hidden="true" className={detailIconClass} />
                  <div className={detailBodyClass}>
                    <dt className={detailLabelClass}>
                      <span className="lg:hidden">GSTIN: </span>
                      <span className="hidden lg:inline">GSTIN</span>
                    </dt>
                    <dd className={detailValueClass}>
                      <span className="spec-values inline-flex min-h-11 items-center lg:min-h-0">
                        {business.gstin}
                      </span>
                    </dd>
                  </div>
                </div>
              </dl>
            </address>

            {whatsappUrl && (
              <p className="mt-5 max-w-none lg:mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("accent", { shape: "soft", className: "w-full lg:w-auto" })}
                >
                  <MessageCircle aria-hidden="true" className="size-5" />
                  Enquire on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </p>
            )}
          </div>

          <div className="min-w-0">
            <ContactForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
