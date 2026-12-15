import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { resolveEnquiryItems } from "../../lib/enquiry";
import { useEnquiry } from "../../state/EnquiryContext";
import type { EnquiryItem, Product } from "../../types";
import { ProductImage } from "../products/ProductImage";
import { QuantityStepper } from "../products/QuantityStepper";
import { EnquiryActions } from "./EnquiryActions";

function EnquiryRow({ product, stored }: { product: Product; stored: EnquiryItem }) {
  const { remove, setQuantity, setVariant } = useEnquiry();
  const variantId = useId();
  const variants = product.variants ?? [];
  const quantity = stored.quantity ?? 1;

  return (
    <li className="border-t border-line py-5">
      <div className="flex flex-wrap gap-4">
        <div className="w-20 shrink-0">
          <ProductImage product={product} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg">
            <Link
              to={`/product/${product.slug}`}
              className="underline underline-offset-2 hover:no-underline"
            >
              {product.name}
            </Link>
          </h2>
          <p className="mt-1 text-sm text-muted">{product.subcategory}</p>

          {variants.length > 0 && (
            <div className="mt-3">
              <label htmlFor={variantId} className="block text-sm font-medium">
                Variant
              </label>
              <select
                id={variantId}
                value={stored.variantId ?? ""}
                onChange={(event) => setVariant(product, event.target.value || null)}
                className="mt-1 min-h-11 w-full max-w-sm rounded-control border border-edge bg-surface px-3 text-base text-ink"
              >
                <option value="">No variant selected</option>
                {variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {product.quantityEnabled && (
              <QuantityStepper
                product={product}
                quantity={quantity}
                onChange={(value) => setQuantity(product, value)}
              />
            )}
            <button
              type="button"
              onClick={() => remove(product)}
              className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
            >
              Remove
              <span className="sr-only"> {product.name} from your enquiry list</span>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}

export function EnquiryView() {
  const { items, clear, persistent } = useEnquiry();
  const [message, setMessage] = useState("");
  const messageId = useId();
  const resolved = resolveEnquiryItems(items, products);

  const rows = items.flatMap((stored) => {
    const product = products.find((candidate) => candidate.id === stored.productId);
    return product ? [{ stored, product }] : [];
  });

  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop">
      <h1 tabIndex={-1}>Your enquiry list</h1>

      {rows.length === 0 ? (
        <div className="mt-6 max-w-2xl">
          <p className="text-md">Your enquiry list is empty.</p>
          <p className="mt-2 text-sm text-muted">
            Add products from the catalogue and send one enquiry for all of them.
          </p>
          <p className="mt-4">
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center rounded-control bg-forest px-5 font-medium text-surface"
            >
              Browse products
            </Link>
          </p>
          <div className="mt-6 rounded-plate border border-line bg-surface p-4">
            <h2 className="text-lg">Send a general enquiry</h2>
            <div className="mt-3">
              <EnquiryActions kind="general" />
            </div>
          </div>
        </div>
      ) : (
        <>
          <p className="mt-3 text-sm text-muted">
            {persistent
              ? "Your list is saved in this browser only."
              : "Your browser blocked storage, so your list is kept on this page only."}
          </p>

          <ol className="mt-4 list-decimal pl-6">
            {rows.map(({ stored, product }) => (
              <EnquiryRow key={product.id} product={product} stored={stored} />
            ))}
          </ol>

          <div className="mt-6">
            <label htmlFor={messageId} className="block text-sm font-medium">
              Additional message (optional)
            </label>
            <textarea
              id={messageId}
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-1 w-full max-w-2xl rounded-control border border-edge bg-surface px-3 py-2 text-base text-ink"
            />
          </div>

          <div className="mt-6">
            <EnquiryActions
              kind="list"
              items={resolved}
              customerMessage={message}
              showCopy
            />
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={clear}
              className="inline-flex min-h-11 items-center rounded-control border border-edge bg-surface px-4 text-sm font-medium text-ink"
            >
              Clear list
            </button>
          </div>
        </>
      )}
    </div>
  );
}
