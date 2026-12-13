import type { Product } from "../../types";

// TODO(phase 3): photos, specifications and the enquiry actions come later.
export function ProductView({ product }: { product: Product }) {
  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile">
      <h1 tabIndex={-1}>{product.name}</h1>
    </div>
  );
}
