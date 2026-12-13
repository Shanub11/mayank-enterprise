import { ClipboardList, Menu, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "../../config/site";
import { useEnquiry } from "../../state/EnquiryContext";

function enquiryListLabel(count: number): string {
  if (count === 0) return "Enquiry list, empty";
  if (count === 1) return "Enquiry list, 1 product";
  return `Enquiry list, ${count} products`;
}

const navLinkClass =
  "inline-flex min-h-11 items-center px-2 text-sm font-medium text-surface hover:underline underline-offset-4";

export function Header() {
  const { count } = useEnquiry();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // The menu closes on any route change, including the back button.
  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="surface-machine sticky top-0 z-20 bg-machine text-surface">
      <div className="mx-auto flex h-14 max-w-page items-center gap-2 px-gutter-sm">
        {/* TODO(confirm): no logo supplied yet, so the wordmark is plain text. */}
        <a
          href="#top"
          className="inline-flex min-h-11 items-center font-heading text-lg font-semibold text-surface"
        >
          Mayank Enterprise
        </a>

        <nav aria-label="Main" className="ml-auto hidden md:flex">
          {site.navigation.map((item) => (
            <a key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#/enquiry"
          aria-label={enquiryListLabel(count)}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-control bg-stencil px-3 font-medium text-ink md:ml-4"
        >
          <ClipboardList aria-hidden="true" className="size-4" />
          <span aria-hidden="true" className="hidden text-sm md:inline">
            Enquiry list
          </span>
          <span aria-hidden="true" className="spec-values text-sm">
            {count}
          </span>
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label="Menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex size-11 items-center justify-center rounded-control border border-surface text-surface md:hidden"
        >
          {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Main menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full border-t border-weld bg-machine px-gutter-sm py-1 md:hidden"
      >
        {site.navigation.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="flex min-h-11 items-center text-sm font-medium text-surface hover:underline underline-offset-4"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
