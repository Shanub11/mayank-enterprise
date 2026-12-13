import { business } from "../../config/business";
import { buildMailtoHref } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { EnquiryActions } from "../enquiry/EnquiryActions";

const contactLinkClass = "underline underline-offset-2";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-section-mobile md:scroll-mt-20 md:py-section-desktop"
    >
      <h2 id="contact-heading">Contact</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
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

        <div>
          <h3>Send a general enquiry</h3>
          <div className="mt-4">
            <EnquiryActions kind="general" />
          </div>
        </div>
      </div>
    </section>
  );
}
