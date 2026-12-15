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

const navLinkClass =
  "inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink hover:underline underline-offset-4";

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
      <div className="mx-auto flex h-14 max-w-page items-center gap-1 px-gutter-sm sm:gap-2">
        {/* The logo is decorative here: the wordmark beside it names the link. */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === "/" && location.hash === "") window.scrollTo(0, 0);
          }}
          className="flex min-w-0 items-center gap-1.5 font-heading text-base font-semibold text-ink sm:gap-2 sm:text-lg"
        >
          <img src={logoUrl} alt="" width={133} height={120} className="h-10 w-auto shrink-0" />
          <span className="truncate">Mayank Enterprise</span>
        </Link>

        <nav aria-label="Main" className="ml-auto hidden md:flex">
          {site.navigation.map((item) => (
            <Link key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/enquiry"
          aria-label={enquiryListLabel(count)}
          className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-2 rounded-control bg-gold px-3 font-medium text-forest-deep md:ml-4"
        >
          <ClipboardList aria-hidden="true" className="size-4" />
          <span aria-hidden="true" className="hidden text-sm md:inline">
            Enquiry list
          </span>
          <span aria-hidden="true" className="spec-values text-sm">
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
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge text-ink md:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Main menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-t border-line bg-surface px-gutter-sm py-1 md:hidden"
      >
        {site.navigation.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={() => setOpenRoute(null)}
            className="flex min-h-11 items-center text-sm font-medium text-ink hover:underline underline-offset-4"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
