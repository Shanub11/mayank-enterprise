import { Check } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getProductCategory } from "../../lib/catalogue";
import { useEnquiry } from "../../state/EnquiryContext";
import type { EnquiryLineItem, Product } from "../../types";
import { EnquiryActions } from "../enquiry/EnquiryActions";
import { PageHeader } from "../ui/PageHeader";
import { ProductGallery } from "./ProductGallery";
import { QuantityStepper } from "./QuantityStepper";

const addClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-control bg-rust px-4 text-ui font-medium text-surface transition-colors duration-150 hover:bg-rust-dark sm:w-auto";
const quietClass =
  "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-control border border-edge bg-surface px-4 text-ui font-medium text-ink transition-colors duration-150 hover:border-ink sm:w-auto";

export function ProductView({ product }: { product: Product }) {
  const { items, add, remove, setVariant, setQuantity } = useEnquiry();
  const category = getProductCategory(product.category);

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

  const enquiryItem: EnquiryLineItem = { product, categoryName: product.subcategory };
  if (chosenVariant) enquiryItem.variantName = chosenVariant.name;

  const breadcrumbs = [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    {
      label: category ? category.name : product.category,
      to: `/products/${product.category}`,
    },
  ];

  return (
    <div className="mx-auto max-w-page px-gutter-sm pb-section-mobile md:pb-section-desktop">
      <PageHeader breadcrumbs={breadcrumbs} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <ProductGallery product={product} />
        </div>

        <div className="min-w-0 lg:col-span-7">
          <p className="text-sm text-muted">
            <Link
              to={`/products/${product.category}`}
              className="underline-offset-2 transition-colors duration-150 hover:text-navy hover:underline"
            >
              {product.subcategory}
            </Link>
          </p>
          <h1 tabIndex={-1} className="mt-1 text-[1.875rem] leading-heading">
            {product.name}
          </h1>
          <p className="mt-3 text-base text-ink">{product.shortDescription}</p>

          {variants.length > 0 && (
            <div className="mt-5">
              <label htmlFor={variantSelectId} className="block text-sm font-medium text-ink">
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

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            {inList ? (
              <div className="flex flex-wrap items-center gap-3">
                <p className="inline-flex min-h-11 items-center gap-2 rounded-control border border-line bg-surface px-3 text-sm font-medium text-ink">
                  <Check aria-hidden="true" className="size-4 text-navy" />
                  In your enquiry list
                </p>
                <button
                  type="button"
                  onClick={() => remove(product)}
                  className="inline-flex min-h-11 items-center text-ui font-medium text-navy underline underline-offset-2 hover:text-rust"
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
              </div>
            ) : (
              <button type="button" onClick={handleAdd} className={addClass}>
                Add to enquiry
              </button>
            )}
            <button
              type="button"
              aria-expanded={panelOpen}
              aria-controls={panelId}
              onClick={() => (panelOpen ? setPanelOpen(false) : openPanel(false))}
              className={quietClass}
            >
              Enquire about this product
            </button>
          </div>

          <div
            id={panelId}
            ref={panelRef}
            tabIndex={-1}
            hidden={!panelOpen}
            className="mt-4 rounded-plate border border-line bg-surface p-4"
          >
            <EnquiryActions kind="product" item={enquiryItem} />
          </div>

          {variants.length > 0 && (
            <section className="mt-8">
              <h2 className="text-xl">Variants</h2>
              <ul className="mt-3 list-none divide-y divide-line rounded-plate border border-line bg-surface p-0">
                {variants.map((variant) => (
                  <li key={variant.id} className="px-4 py-2.5 text-base text-ink">
                    {variant.name}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {product.specifications && product.specifications.length > 0 && (
            <section className="mt-8">
              <h2 className="text-xl">Specifications</h2>
              <dl className="mt-3 divide-y divide-line rounded-plate border border-line bg-surface">
                {product.specifications.map((specification) => (
                  <div
                    key={specification.label}
                    className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="text-sm text-muted">{specification.label}</dt>
                    <dd className="spec-values text-base text-ink">{specification.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {product.description && (
            <section className="mt-8">
              <h2 className="text-xl">Description</h2>
              <p className="mt-2 text-base">{product.description}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
