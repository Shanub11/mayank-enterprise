import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { getCategory } from "../../lib/catalogue";
import { hasNavigatedWithinApp } from "../../lib/route";
import { isPlainLeftClick } from "../../lib/utils";
import { useEnquiry } from "../../state/EnquiryContext";
import type { EnquiryLineItem, Product } from "../../types";
import { EnquiryActions } from "../enquiry/EnquiryActions";
import { ProductGallery } from "./ProductGallery";
import { QuantityStepper } from "./QuantityStepper";

const addClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control bg-stencil px-4 font-medium text-ink";
const quietClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-edge bg-surface px-4 font-medium text-ink";

/** Back to the catalogue, or back in history so the filter and scroll return. */
function BackToProducts() {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    // A direct link has no catalogue behind it, so the plain #products link is used.
    if (!hasNavigatedWithinApp()) return;
    event.preventDefault();
    window.history.back();
  };

  return (
    <a
      href="#products"
      onClick={handleClick}
      className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
    >
      Back to products
    </a>
  );
}

export function ProductView({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  const { items, add, remove, setVariant, setQuantity } = useEnquiry();

  const stored = items.find((item) => item.productId === product.id);
  const inList = stored !== undefined;
  const variants = product.variants ?? [];
  const [localVariantId, setLocalVariantId] = useState("");
  const [panelOpen, setPanelOpen] = useState(false);
  const focusPanel = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const variantSelectId = useId();

  // A product in the list shows the list's variant; otherwise the local choice.
  const chosenVariantId = inList ? (stored.variantId ?? "") : localVariantId;
  const chosenVariant = variants.find((variant) => variant.id === chosenVariantId);
  const quantity = stored?.quantity ?? 1;

  useEffect(() => {
    if (!panelOpen || !focusPanel.current) return;
    focusPanel.current = false;
    panelRef.current?.focus();
  }, [panelOpen]);

  const handleVariantChange = (value: string) => {
    // Keep the local choice in step even when the product is in the list, so a
    // later removal shows the variant the visitor last saw selected.
    setLocalVariantId(value);
    if (inList) setVariant(product, value === "" ? null : value);
  };

  const handleAdd = () => {
    add(product);
    if (chosenVariant) setVariant(product, chosenVariant.id);
  };

  const openPanel = (moveFocus: boolean) => {
    focusPanel.current = moveFocus;
    setPanelOpen(true);
  };

  const enquiryItem: EnquiryLineItem = { product, categoryName: category?.name ?? "" };
  if (chosenVariant) enquiryItem.variantName = chosenVariant.name;

  const enquiryButton = (moveFocus: boolean) => (
    <button
      type="button"
      aria-expanded={panelOpen}
      aria-controls={panelId}
      onClick={() => (panelOpen ? setPanelOpen(false) : openPanel(moveFocus))}
      className={quietClass}
    >
      Enquire about this product
    </button>
  );

  return (
    <div className="mx-auto max-w-page px-gutter-sm py-section-mobile pb-32 md:pb-section-desktop">
      <BackToProducts />

      <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <ProductGallery product={product} />
        </div>

        <div className="min-w-0">
          {category && <p className="text-sm text-muted">{category.name}</p>}
          <h1 tabIndex={-1}>{product.name}</h1>
          <p className="mt-3 text-md">{product.shortDescription}</p>

          {variants.length > 0 && (
            <div className="mt-5">
              <label htmlFor={variantSelectId} className="block text-sm font-medium">
                Variant
              </label>
              <select
                id={variantSelectId}
                value={chosenVariantId}
                onChange={(event) => handleVariantChange(event.target.value)}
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

          <div className="mt-6 hidden flex-wrap items-center gap-3 md:flex">
            {inList ? (
              <>
                <p className="inline-flex min-h-11 items-center gap-2 rounded-control border border-edge bg-surface px-4 font-medium">
                  <Check aria-hidden="true" className="size-4" />
                  In your enquiry list
                </p>
                <button
                  type="button"
                  onClick={() => remove(product)}
                  className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
                >
                  Remove
                  <span className="sr-only"> {product.name} from your enquiry list</span>
                </button>
                {product.quantityEnabled && (
                  <QuantityStepper
                    product={product}
                    quantity={quantity}
                    onChange={(value) => setQuantity(product, value)}
                  />
                )}
              </>
            ) : (
              <button type="button" onClick={handleAdd} className={addClass}>
                Add to enquiry
              </button>
            )}
            {enquiryButton(false)}
          </div>

          <div
            id={panelId}
            ref={panelRef}
            tabIndex={-1}
            hidden={!panelOpen}
            className="mt-4 rounded-plate border border-weld bg-surface p-4"
          >
            <EnquiryActions kind="product" item={enquiryItem} />
          </div>

          {variants.length > 0 && (
            <section className="mt-8">
              <h2>Variants</h2>
              <ul className="mt-2 list-none space-y-1 p-0">
                {variants.map((variant) => (
                  <li key={variant.id}>{variant.name}</li>
                ))}
              </ul>
            </section>
          )}

          {product.specifications && product.specifications.length > 0 && (
            <section className="mt-8">
              <h2>Specifications</h2>
              <dl className="mt-2 divide-y divide-weld border-t border-weld">
                {product.specifications.map((specification) => (
                  <div key={specification.label} className="flex flex-wrap gap-2 py-2">
                    <dt className="w-40 shrink-0 text-sm text-muted">{specification.label}</dt>
                    <dd className="spec-values">{specification.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {product.description && (
            <section className="mt-8">
              <h2>Description</h2>
              <p className="mt-2">{product.description}</p>
            </section>
          )}
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-weld bg-surface px-gutter-sm pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="mx-auto flex max-w-page items-center gap-3 py-2">
          {inList ? (
            <a
              href="#/enquiry"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-control border border-edge bg-surface px-3 text-sm font-medium text-ink"
            >
              <Check aria-hidden="true" className="size-4" />
              View enquiry list
            </a>
          ) : (
            <button type="button" onClick={handleAdd} className={`${addClass} flex-1`}>
              Add to enquiry
            </button>
          )}
          <div className="flex-1">{enquiryButton(true)}</div>
        </div>
      </div>
    </div>
  );
}
