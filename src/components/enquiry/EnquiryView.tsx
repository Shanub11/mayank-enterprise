import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import { resolveEnquiryItems } from "../../lib/enquiry";
import { useEnquiry } from "../../state/EnquiryContext";
import type { EnquiryItem, Product } from "../../types";
import { ProductImage } from "../products/ProductImage";
import { QuantityStepper } from "../products/QuantityStepper";
import { PageHeader } from "../ui/PageHeader";
import { EnquiryActions } from "./EnquiryActions";

function EnquiryRow({ product, stored }: { product: Product; stored: EnquiryItem }) {
  const { remove, setQuantity, setVariant } = useEnquiry();
  const variantId = useId();
  const variants = product.variants ?? [];
  const quantity = stored.quantity ?? 1;

  return (
    <li className="p-4">
      <div className="flex items-start gap-4">
        <div className="size-14 shrink-0 overflow-hidden rounded-control border border-line bg-raised">
          <ProductImage product={product} shape="tile" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="text-lg">
                <Link
                  to={`/product/${product.slug}`}
                  className="text-ink underline-offset-2 hover:text-navy hover:underline"
                >
                  {product.name}
                </Link>
              </h2>
              <p className="mt-0.5 text-sm text-muted">{product.subcategory}</p>
            </div>
            <button
              type="button"
              onClick={() => remove(product)}
              className="inline-flex min-h-11 items-center text-ui font-medium text-navy underline underline-offset-2 hover:text-rust sm:min-h-0"
            >
              Remove
              <span className="sr-only"> {product.name} from your enquiry list</span>
            </button>
          </div>

          {(variants.length > 0 || product.quantityEnabled) && (
            <div className="mt-3 flex flex-wrap items-end gap-4">
              {variants.length > 0 && (
                <div className="w-full max-w-xs">
                  <label htmlFor={variantId} className="block text-sm font-medium text-ink">
                    Variant
                  </label>
                  <select
                    id={variantId}
                    value={stored.variantId ?? ""}
                    onChange={(event) => setVariant(product, event.target.value || null)}
                    className="mt-1 min-h-11 w-full rounded-control border border-edge bg-surface px-3 text-base text-ink"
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

              {product.quantityEnabled && (
                <QuantityStepper
                  product={product}
                  quantity={quantity}
                  onChange={(value) => setQuantity(product, value)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export function EnquiryView() {
  const { items, clear, persistent } = useEnquiry();
  const [message, setMessage] = useState("");
  const [confirmingClear, setConfirmingClear] = useState(false);
  const clearButtonRef = useRef<HTMLButtonElement>(null);
  const messageId = useId();
  const resolved = resolveEnquiryItems(items, products);

  const rows = items.flatMap((stored) => {
    const product = products.find((candidate) => candidate.id === stored.productId);
    return product ? [{ stored, product }] : [];
  });

  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Enquiry list" }];

  return (
    <div className="mx-auto max-w-page px-gutter-sm pb-section-mobile md:pb-section-desktop">
      <PageHeader
        breadcrumbs={breadcrumbs}
        title="Your enquiry list"
        description={
          rows.length > 0
            ? persistent
              ? "Your list is saved in this browser only."
              : "Your browser blocked storage, so your list is kept on this page only."
            : undefined
        }
      />

      {rows.length === 0 ? (
        <div className="max-w-2xl">
          <p className="text-base text-muted">
            Your enquiry list is empty. Add products from the catalogue and send one enquiry for
            all of them.
          </p>
          <p className="mt-4">
            <Link
              to="/products"
              className="inline-flex min-h-11 items-center rounded-control bg-navy px-5 text-ui font-medium text-surface transition-colors duration-150 hover:bg-navy-light"
            >
              Browse products
            </Link>
          </p>
          <div className="mt-6 rounded-plate border border-line bg-surface p-5">
            <h2 className="text-lg">Send a general enquiry</h2>
            <div className="mt-3">
              <EnquiryActions kind="general" />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="rounded-plate border border-line bg-surface">
              <ol className="m-0 list-none divide-y divide-line p-0">
                {rows.map(({ stored, product }) => (
                  <EnquiryRow key={product.id} product={product} stored={stored} />
                ))}
              </ol>
            </div>
          </div>

          <aside className="min-w-0 rounded-plate border border-line bg-surface p-5 lg:sticky lg:top-[88px] lg:col-span-4">
            <h2 className="text-xl">Enquiry summary</h2>
            <p className="mt-1 text-sm text-muted">
              {rows.length === 1 ? "1 product" : `${rows.length} products`}
            </p>

            <div className="mt-4">
              <label htmlFor={messageId} className="block text-sm font-medium text-ink">
                Additional message (optional)
              </label>
              <textarea
                id={messageId}
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-1 w-full rounded-control border border-edge bg-surface px-3 py-2 text-base text-ink"
              />
            </div>

            <div className="mt-5">
              <EnquiryActions
                kind="list"
                items={resolved}
                customerMessage={message}
                showCopy
                layout="stacked"
              />
            </div>

            <div className="mt-5 border-t border-line pt-4">
              {confirmingClear ? (
                <div className="space-y-3">
                  <p className="text-sm text-ink">Remove all items from your enquiry list?</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        clear();
                        setConfirmingClear(false);
                      }}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-control bg-rust px-4 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark"
                    >
                      Confirm clear
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmingClear(false);
                        requestAnimationFrame(() => clearButtonRef.current?.focus());
                      }}
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  ref={clearButtonRef}
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink"
                >
                  Clear list
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
