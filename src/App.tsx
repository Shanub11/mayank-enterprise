import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/layout/Footer";
import { Header } from "./components/layout/Header";
import { products } from "./data/products";
import { CategoryPage } from "./pages/CategoryPage";
import { EnquiryPage } from "./pages/EnquiryPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProductPage } from "./pages/ProductPage";
import { ProductsPage } from "./pages/ProductsPage";
import { EnquiryProvider, useEnquiry } from "./state/EnquiryContext";

function AppShell() {
  const location = useLocation();
  const { status } = useEnquiry();
  const mainRef = useRef<HTMLElement>(null);

  // Route change: scroll to top and move focus to the page's h1. A #hash
  // scrolls to that section instead and focuses its heading.
  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        const heading = target.matches("h1, h2, h3")
          ? target
          : target.querySelector<HTMLElement>("h1, h2, h3");
        const focusTarget = heading && heading.tabIndex === -1 ? heading : target;
        if (focusTarget instanceof HTMLElement) {
          focusTarget.focus({ preventScroll: true });
        }
        return;
      }
    }
    window.scrollTo(0, 0);
    const heading = mainRef.current?.querySelector<HTMLElement>("h1");
    heading?.focus({ preventScroll: true });
  }, [location.pathname, location.hash]);

  return (
    <div id="top" className="flex min-h-dvh flex-col bg-cream text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-30 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:categorySlug" element={<CategoryPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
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
