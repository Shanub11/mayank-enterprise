import { Link } from "react-router-dom";

const actionClass =
  "inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 font-medium text-ink";

/**
 * Shown when a route or product slug does not resolve. Both cases lead back
 * to the home page and the product list.
 */
export function NotFoundNotice({ kind }: { kind: "product" | "page" }) {
  const isProduct = kind === "product";
  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
      <h1 tabIndex={-1}>{isProduct ? "Product not found" : "Page not found"}</h1>
      <p className="mt-3 text-muted">
        {isProduct
          ? "This product is not in the catalogue. Check the product list for similar items."
          : "This page does not exist. Check the product list to see what we supply."}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to="/" className={actionClass}>
          Go to home
        </Link>
        <Link to="/products" className={actionClass}>
          Browse products
        </Link>
      </div>
    </div>
  );
}
