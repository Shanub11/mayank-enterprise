import { ClipboardList, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoUrl from "../../assets/logo.png";
import { site } from "../../config/site";
import { useEnquiry } from "../../state/EnquiryContext";

function enquiryListLabel(count: number): string {
  if (count === 0) return "Enquiry list, empty";
  if (count === 1) return "Enquiry list, 1 product";
  return `Enquiry list, ${count} products`;
}

function isNavActive(pathname: string, hash: string, to: string): boolean {
  const [path, anchor] = to.split("#");
  if (anchor) return pathname === path && hash === `#${anchor}`;
  if (path === "/") return pathname === "/" && hash === "";
  if (path === "/products") return pathname === "/products" || pathname.startsWith("/products/");
  return pathname === path;
}

const desktopLinkClass =
  "inline-flex min-h-11 items-center px-2 text-ui transition-colors duration-150 lg:px-3";
const activeLinkClass = "text-ink underline decoration-navy decoration-2 underline-offset-8";
const idleLinkClass = "text-muted hover:text-ink";

export function Header() {
  const { count } = useEnquiry();
  const location = useLocation();
  const routeKey = `${location.pathname}${location.hash}`;
  // The menu is open only on the route where it was opened, so any route
  // change, including the back button, closes it without an effect.
  const [openRoute, setOpenRoute] = useState<string | null>(null);
  const menuOpen = openRoute === routeKey;
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenRoute(null);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface text-ink">
      <div className="mx-auto grid h-16 max-w-page grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-gutter-sm md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-4">
        {/* The logo is decorative here: the wordmark beside it names the link. */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === "/" && location.hash === "") window.scrollTo(0, 0);
          }}
          className="flex min-h-11 min-w-0 items-center gap-2 text-ink"
        >
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-logo-tile p-1">
            <img src={logoUrl} alt="" width={133} height={120} className="size-full object-contain" />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-lg font-semibold leading-tight md:overflow-visible">
              Mayank Enterprise
            </span>
            <span className="hidden truncate text-xs leading-tight text-muted sm:block md:hidden lg:block">
              {site.descriptor}
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center justify-center md:flex">
          {site.navigation.map((item) => {
            const active = isNavActive(location.pathname, location.hash, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={`${desktopLinkClass} ${active ? activeLinkClass : idleLinkClass}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 justify-self-end md:gap-2">
          <Link
            to="/enquiry"
            aria-label={enquiryListLabel(count)}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-control bg-rust px-2 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark sm:gap-2 sm:px-3"
          >
            <ClipboardList aria-hidden="true" className="size-4 shrink-0" />
            <span aria-hidden="true" className="hidden sm:inline">
              Enquiry list
            </span>
            <span
              aria-hidden="true"
              className="spec-values inline-flex min-w-5 items-center justify-center rounded-control bg-surface px-1 text-xs font-semibold leading-5 text-rust-dark"
            >
              {count}
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label="Menu"
            onClick={() => setOpenRoute(menuOpen ? null : routeKey)}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge bg-surface text-ink transition-colors duration-150 hover:border-ink md:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <nav
        id={menuId}
        aria-label="Main menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-t border-line bg-surface px-gutter-sm py-2 md:hidden"
      >
        {site.navigation.map((item) => {
          const active = isNavActive(location.pathname, location.hash, item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? "page" : undefined}
              onClick={() => setOpenRoute(null)}
              className={`flex min-h-11 items-center text-ui font-medium transition-colors duration-150 ${active
                  ? "text-ink underline decoration-navy decoration-2 underline-offset-4"
                  : idleLinkClass
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
