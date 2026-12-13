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

    if (routeChanged && previous.name === "home" && route.name !== "home") {
      homeScroll.current = window.scrollY;
    }

    const anchorId = route.name === "home" && !hash.startsWith("#/") ? hash.slice(1) : "";
    const anchor = anchorId ? document.getElementById(anchorId) : null;
    if (anchor) {
      anchor.scrollIntoView();
    } else if (routeChanged) {
      window.scrollTo(0, route.name === "home" ? homeScroll.current : 0);
    }

    // Only a view change moves focus, so a plain anchor click keeps it on the link.
    if (!routeChanged) return;
    const heading = mainRef.current?.querySelector("h1");
    if (heading instanceof HTMLElement) heading.focus();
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
