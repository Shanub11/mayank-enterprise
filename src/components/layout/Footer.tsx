import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo.png";
import { business, formatPhoneNumber } from "../../config/business";
import { site } from "../../config/site";
import { productCategories } from "../../data/categories";
import { buildMailtoHref, buildWhatsAppChatUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";

const linkClass =
  "inline-flex min-h-11 items-center text-ui leading-ui text-footer-muted underline-offset-4 transition-colors duration-150 hover:text-surface hover:underline md:min-h-0";
const headingClass = "font-body text-ui font-semibold leading-ui text-surface";
const listClass = "grid list-none gap-2 p-0";
const bodyTextClass = "text-ui leading-ui text-footer-muted";

export function Footer() {
  const whatsappUrl = buildWhatsAppChatUrl(business.whatsappNumber);

  return (
    <footer className="bg-navy text-surface">
      <div className="mx-auto max-w-page px-gutter-sm py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-logo-tile p-1">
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
            <p className={`mt-2 ${bodyTextClass}`}>GIDC, Vapi, Gujarat</p>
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
                    <a href={telHref(phone.number)} className={linkClass}>
                      {formatPhoneNumber(phone.number)}
                    </a>
                  </span>
                ))}
              </span>
              <span className="block">
                <a href={buildMailtoHref(business.email)} className={linkClass}>
                  {business.email}
                </a>
              </span>
              {whatsappUrl && (
                <span className="block">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    WhatsApp: {formatPhoneNumber(business.whatsappNumber)}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </span>
              )}
            </address>
          </div>
        </div>

        <div className="mt-7 border-t border-footer-line pt-5">
          <p className={`mx-auto w-fit ${bodyTextClass} md:mx-0`}>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
