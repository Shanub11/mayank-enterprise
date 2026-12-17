import { Link } from "react-router-dom";
import { PageHeader } from "./PageHeader";

const primaryClass =
  "inline-flex min-h-11 items-center rounded-control bg-navy px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-navy-light";
const secondaryClass =
  "inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink";

/**
 * Shown when a route or product slug does not resolve. Both cases lead back
 * to the product list and the home page.
 */
export function NotFoundNotice({ kind }: { kind: "product" | "page" }) {
  const isProduct = kind === "product";
  const breadcrumbs = isProduct
    ? [
        { label: "Home", to: "/" },
        { label: "Products", to: "/products" },
        { label: "Not found" },
      ]
    : [{ label: "Home", to: "/" }, { label: "Page not found" }];

  return (
    <div className="mx-auto max-w-page px-gutter-sm pb-section-mobile md:pb-section-desktop">
      <PageHeader
        breadcrumbs={breadcrumbs}
        title={isProduct ? "Product not found" : "Page not found"}
        description={
          isProduct
            ? "This product is not in the catalogue. Check the product list for similar items."
            : "This page does not exist. Check the product list to see what we supply."
        }
      />
      <div className="flex flex-wrap gap-3">
        <Link to="/products" className={primaryClass}>
          Browse products
        </Link>
        <Link to="/" className={secondaryClass}>
          Go to home
        </Link>
      </div>
    </div>
  );
}
