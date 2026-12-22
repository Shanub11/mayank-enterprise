import { Command, Mail, MapPin, MessageCircle, Smartphone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildMailtoHref, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { ContactForm } from "../enquiry/ContactForm";
import { buttonClass } from "../ui/Button";
import { Section } from "../ui/Section";

const eyebrowClass =
  "text-meta font-semibold uppercase tracking-[0.08em] text-accent-light"; // guardrail-allow: short section eyebrow is uppercase, as in the supplied design
const labelClass =
  "text-meta font-semibold uppercase tracking-[0.06em] text-on-ink-muted"; // guardrail-allow: contact info labels are uppercase in the supplied design
const valueClass = "mt-1 text-base text-on-ink lg:text-meta";
const linkClass =
  "spec-values inline-flex min-w-0 min-h-11 items-center wrap-anywhere text-on-ink underline underline-offset-[3px] transition-colors duration-150 hover:text-accent-light lg:min-h-9";

/** One contact detail: 40px icon tile beside a label and value. */
function ContactDetail({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 gap-4 lg:gap-3">
      <span
        aria-hidden="true"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-panel bg-surface/10"
      >
        <Icon className="size-5 text-accent-light" />
      </span>
      <div className="min-w-0 flex-1">
        <dt className={labelClass}>{label}</dt>
        <dd className={valueClass}>{children}</dd>
      </div>
    </div>
  );
}

export function Contact() {
  const whatsappUrl = buildWhatsAppUrl(
    business.whatsappNumber,
    buildGeneralEnquiryText("whatsapp"),
  );
  // Lets a long email wrap after the "@" instead of in the middle of a word.
  const [emailName, emailDomain] = business.email.split("@");

  return (
    <Section
      id="contact"
      labelledBy="contact-heading"
      background="paper"
      borderTop={false}
      padding="none"
      className="py-12 lg:py-8"
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-card border border-line bg-surface shadow-sm lg:grid-cols-12">
        <div className="on-ink-surface bg-ink p-10 text-on-ink lg:col-span-6 lg:px-12 lg:py-8">
          <p className={eyebrowClass}>Get in touch</p>
          <h2 id="contact-heading" tabIndex={-1} className="mt-2 text-surface">
            {business.name}
          </h2>

          <address className="not-italic">
            <dl className="mt-8 lg:mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 min-[1200px]:grid-cols-2 min-[1200px]:gap-x-4">
              <ContactDetail icon={MapPin} label="Address">
                <span className="flex flex-col leading-snug">
                  {business.addressLines.map((line) => (
                    <span key={line} className="text-pretty">
                      {line}
                    </span>
                  ))}
                </span>
              </ContactDetail>

              <ContactDetail icon={Smartphone} label="Mobile">
                {business.phones.map((phone) => {
                  const formatted = formatPhoneNumber(phone.number);
                  return (
                    <span key={phone.number} className="block">
                      <a
                        href={telHref(phone.number)}
                        aria-label={`Call ${formatted}`}
                        className={linkClass}
                      >
                        {formatted}
                      </a>
                    </span>
                  );
                })}
              </ContactDetail>

              <ContactDetail icon={Mail} label="Email">
                <a href={buildMailtoHref(business.email)} className={linkClass}>
                  <span className="min-w-0">
                    {emailName}@<wbr />
                    {emailDomain}
                  </span>
                </a>
              </ContactDetail>

              <ContactDetail icon={Command} label="GSTIN">
                <span className="spec-values inline-flex min-h-11 items-center lg:min-h-9">
                  {business.gstin}
                </span>
              </ContactDetail>
            </dl>
          </address>

          {whatsappUrl && (
            <p className="mt-8 max-w-none lg:mt-6">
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
            </p>
          )}
        </div>

        <div className="min-w-0 bg-surface p-10 text-ink lg:col-span-6 lg:px-12 lg:py-8">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
