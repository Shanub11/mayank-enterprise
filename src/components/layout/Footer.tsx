import { Link } from "react-router-dom";
import logoUrl from "../../assets/logo.png";
import { business } from "../../config/business";
import { site } from "../../config/site";
import { buildMailtoHref } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";

const linkClass = "underline underline-offset-2";

export function Footer() {
  return (
    <footer className="surface-brand bg-forest text-surface">
      <div className="mx-auto max-w-page px-gutter-sm py-10">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-plate bg-surface p-1">
            <img src={logoUrl} alt="" width={133} height={120} className="size-full object-contain" />
          </span>
          <div>
            <p className="font-heading text-lg font-semibold">{business.name}</p>
            <p className="text-sm text-tint">{business.tagline}</p>
          </div>
        </div>
        <p className="mt-4 text-sm">{site.footerDescription}</p>

        <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-6">
          {site.navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="inline-flex min-h-11 items-center text-sm font-medium text-surface"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <address className="mt-2 text-sm not-italic">
          {business.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
          <span className="mt-2 block">
            {business.phones.map((phone) => (
              <span key={phone.number} className="block">
                {phone.label}:{" "}
                <a href={telHref(phone.number)} className={linkClass}>
                  {phone.number}
                </a>
              </span>
            ))}
          </span>
          <span className="mt-2 block">
            Email:{" "}
            <a href={buildMailtoHref(business.email)} className={linkClass}>
              {business.email}
            </a>
          </span>
          <span className="mt-2 block">GSTIN: {business.gstin}</span>
        </address>

        <p className="mt-6 text-sm">
          © {new Date().getFullYear()} {business.name}
        </p>
      </div>
    </footer>
  );
}
