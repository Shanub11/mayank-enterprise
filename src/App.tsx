import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { EnquiryView } from "./components/enquiry/EnquiryView";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { ProductView } from "./components/products/ProductView";
import { About } from "./components/sections/About";
import { Contact } from "./components/sections/Contact";
import { Hero } from "./components/sections/Hero";
import { Products } from "./components/sections/Products";
import { NotFoundNotice } from "./components/ui/NotFoundNotice";
import { products } from "./data/products";
import { getProduct } from "./lib/catalogue";
import { useHash, useRoute } from "./lib/route";
import type { Route } from "./lib/route";
import { EnquiryProvider, useEnquiry } from "./state/EnquiryContext";
import type { Product } from "./types";

const HOME_TITLE = "Mayank Enterprise — Industrial Trader and Distributor, GIDC Vapi";

function titleFor(route: Route, product: Product | undefined): string {
  switch (route.name) {
    case "enquiry":
      return "Your enquiry list — Mayank Enterprise";
    case "product":
      return product
        ? `${product.name} — Mayank Enterprise`
        : "Product not found — Mayank Enterprise";
    case "notFound":
      return "Page not found — Mayank Enterprise";
    case "home":
      return HOME_TITLE;
  }
}

function AppShell() {
  const route = useRoute();
  const hash = useHash();
  const product = route.name === "product" ? getProduct(products, route.slug) : undefined;
  const { status } = useEnquiry();

  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const previousRoute = useRef(route);
  const homeScroll = useRef(0);
  // The home anchor that was showing when the visitor left, kept in a later
  // effect so this one still sees the value from the last home render.
  const homeHash = useRef("");

  useEffect(() => {
    document.title = titleFor(route, product);
  }, [route, product]);

  useEffect(() => {
    const previous = previousRoute.current;
    // Routes are shared constants, so a new object means a real view change.
    const routeChanged = previous !== route;
    previousRoute.current = route;
    // Leave the scroll alone on the first load, including a deep link.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const anchorId = route.name === "home" && !hash.startsWith("#/") ? hash.slice(1) : "";
    const anchor = anchorId ? document.getElementById(anchorId) : null;

    // Only a view change moves focus, so a plain anchor click keeps it on the link.
    if (!routeChanged) {
      anchor?.scrollIntoView();
      return;
    }

    // Focus first and without scrolling, so the view can stay at the anchor.
    // An anchor with its own focusable heading gets that heading, so the reading
    // and tabbing start where the link points.
    const anchorHeading = anchor?.querySelector<HTMLElement>("h1, h2, h3");
    const heading = mainRef.current?.querySelector("h1");
    const focusTarget =
      anchorHeading && anchorHeading.tabIndex === -1 ? anchorHeading : heading;
    if (focusTarget instanceof HTMLElement) focusTarget.focus({ preventScroll: true });

    // Back to the same home anchor: the saved position is more useful than the
    // top of the section, and it is what the browser would have restored.
    const returnToSavedScroll =
      route.name === "home" &&
      homeScroll.current > 0 &&
      window.location.hash === homeHash.current;

    if (anchor && !returnToSavedScroll) {
      anchor.scrollIntoView();
    } else {
      window.scrollTo(0, route.name === "home" ? homeScroll.current : 0);
    }
  }, [route, hash]);

  // Record the home position while the visitor is still on the home page: once
  // the view is replaced, the shorter page has already clamped window.scrollY.
  // Declared after the effect above, so a return still reads the old value.
  useEffect(() => {
    if (route.name !== "home") return;
    homeHash.current = window.location.hash;
    const record = () => {
      homeScroll.current = window.scrollY;
    };
    record();
    window.addEventListener("scroll", record, { passive: true });
    return () => window.removeEventListener("scroll", record);
  }, [route, hash]);

  let content: ReactNode = null;
  if (route.name === "enquiry") {
    content = <EnquiryView />;
  } else if (route.name === "product") {
    content = product ? (
      <ProductView product={product} />
    ) : (
      <NotFoundNotice kind="product" />
    );
  } else if (route.name === "notFound") {
    content = <NotFoundNotice kind="page" />;
  } else {
    content = (
      <>
        <Hero />
        <Products />
        <About />
        <Contact />
      </>
    );
  }

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-galvanised text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1">
        {content}
      </main>
      <Footer />
      <div aria-live="polite" className="sr-only">
        {status}
      </div>
    </div>
  );
}

function App() {
  return (
    <EnquiryProvider catalogue={products}>
      <AppShell />
    </EnquiryProvider>
  );
}

export default App;
