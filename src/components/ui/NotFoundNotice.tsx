/**
 * Shown when a view path does not resolve. A missing product and an unknown
 * page get their own heading; both lead back to the catalogue.
 */
export function NotFoundNotice({ kind }: { kind: "product" | "page" }) {
  const isProduct = kind === "product";
  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile">
      <h1 tabIndex={-1}>{isProduct ? "Product not found" : "Page not found"}</h1>
      <p className="mt-3 text-muted">
        {isProduct
          ? "This product is not in the catalogue. Check the product list for similar items."
          : "This page does not exist. Check the product list to see what we supply."}
      </p>
      <a
        href="#products"
        className="mt-4 inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 font-medium text-ink"
      >
        Back to products
      </a>
    </div>
  );
}
