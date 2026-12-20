import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo.png";
import { business, formatPhoneNumber } from "../../config/business";
import { site } from "../../config/site";
import { productCategories } from "../../data/categories";
import { buildMailtoHref, buildWhatsAppChatUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { inlineLinkOnInkClass } from "../ui/Button";

const linkClass =
  "inline-flex min-h-11 items-center text-base leading-ui text-on-ink transition-ui hover:underline hover:decoration-1 hover:underline-offset-[3px] md:min-h-0";
const contactLinkClass = `${inlineLinkOnInkClass} inline-flex min-h-11 items-center md:min-h-0`;
const headingClass = "font-body text-title font-semibold text-surface";
const listClass = "grid list-none gap-2 p-0 md:gap-3";
const bodyTextClass = "text-base text-on-ink-muted";

export function Footer() {
  const whatsappUrl = buildWhatsAppChatUrl(business.whatsappNumber);

  return (
    <footer className="on-ink-surface bg-ink text-on-ink">
      <div className="mx-auto max-w-page px-gutter-sm pb-6 pt-12 md:pb-8 md:pt-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              {/* TODO(confirm): the light logo variant is an owner deliverable; keep this logo until it is supplied. */}
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-sm bg-logo-tile p-1">
                <img
                  src={logoUrl}
                  alt=""
                  width={133}
                  height={120}
                  className="size-full object-contain"
                />
              </span>
              <h2 className={headingClass}>{business.name}</h2>
            </div>
            <p className={`mt-3 ${bodyTextClass}`}>{business.tagline}</p>
            <p className={`mt-2 ${bodyTextClass}`}>
              GSTIN: <span className="spec-values">{business.gstin}</span>
            </p>
          </div>

          <nav aria-label="Product categories">
            <h2 className={`${headingClass} mb-3`}>Product categories</h2>
            <ul className={listClass}>
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <Link to={`/products/${category.slug}`} className={linkClass}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Quick links">
            <h2 className={`${headingClass} mb-3`}>Quick links</h2>
            <ul className={listClass}>
              {site.footerQuickLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={`${headingClass} mb-3`}>Contact</h2>
            <address className={`not-italic ${bodyTextClass}`}>
              <span className="block">
                {business.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
              <span className="mt-2 block">
                {business.phones.map((phone) => (
                  <span key={phone.number} className="block">
                    {phone.label}:{" "}
                    <a
                      href={telHref(phone.number)}
                      className={`${contactLinkClass} spec-values`}
                    >
                      {formatPhoneNumber(phone.number)}
                    </a>
                  </span>
                ))}
              </span>
              <span className="block">
                <a href={buildMailtoHref(business.email)} className={contactLinkClass}>
                  {business.email}
                </a>
              </span>
              {whatsappUrl && (
                <span className="block">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${contactLinkClass} gap-1`}
                  >
                    WhatsApp:{" "}
                    <span className="spec-values">{formatPhoneNumber(business.whatsappNumber)}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </span>
              )}
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-footer-line pt-5">
          <p className="text-meta text-on-ink-muted">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
