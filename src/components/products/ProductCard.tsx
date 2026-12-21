import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useEnquiry } from "../../state/EnquiryContext";
import type { Product } from "../../types";
import { buttonClass, inlineLinkClass } from "../ui/Button";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";

const cardClass =
  "flex h-full w-full flex-col rounded-md border border-line bg-surface p-3 transition-ui pointer-fine:hover:border-ink";
const imageFrameClass =
  "size-24 shrink-0 overflow-hidden rounded-md bg-paper p-4 md:aspect-[4/3] md:h-auto md:w-full";
const viewButtonClass = buttonClass("secondary", { compact: true, className: "w-full" });
const addButtonClass = buttonClass("primary", { compact: true, className: "w-full" });
const addedStateClass =
  "inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-ink bg-transparent px-3 text-meta font-semibold text-ink";
const actionGridClass =
  "mt-auto grid grid-cols-[repeat(auto-fit,minmax(8.25rem,1fr))] gap-2 pt-3";

/**
 * One product card: 4:3 paper image frame on top, text and actions below.
 * Under md the image becomes a 96px thumbnail beside the text.
 * Products without a photo show the category icon at 40% opacity.
 */
export function ProductCard({ product }: { product: Product }) {
  const { items, add, remove, setQuantity } = useEnquiry();
  const inList = items.some((item) => item.productId === product.id);
  const quantity = items.find((item) => item.productId === product.id)?.quantity ?? 1;

  const addRef = useRef<HTMLButtonElement>(null);
  const removeRef = useRef<HTMLButtonElement>(null);
  // Only a click on this card's own button moves focus. A change from elsewhere
  // (another card, storage) leaves the keyboard focus where it is.
  const pendingFocus = useRef<"add" | "remove" | null>(null);

  useEffect(() => {
    const pending = pendingFocus.current;
    pendingFocus.current = null;
    if (!pending) return;
    (inList ? removeRef : addRef).current?.focus();
  }, [inList]);

  return (
    <article className={cardClass}>
      <div className="flex gap-3 md:block">
        <div className={imageFrameClass}>
          <ProductImage product={product} shape="tile" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col md:mt-3">
          <p className="truncate text-sm text-muted">{product.subcategory}</p>
          <h3 className="mt-1 line-clamp-2 break-words font-body text-lg font-semibold leading-6 text-ink">
            {product.name}
          </h3>
          {product.shortDescription && (
            <p className="spec-values mt-1.5 line-clamp-2 text-spec font-medium text-ink">
              {product.shortDescription}
            </p>
          )}
        </div>
      </div>

      <div className={actionGridClass}>
        <Link to={`/product/${product.slug}`} className={viewButtonClass}>
          View details
          <span className="sr-only"> for {product.name}</span>
        </Link>
        {!inList ? (
          <button
            ref={addRef}
            type="button"
            onClick={() => {
              pendingFocus.current = "add";
              add(product);
            }}
            className={addButtonClass}
          >
            Add to enquiry<span className="sr-only">: {product.name}</span>
          </button>
        ) : (
          <p className={addedStateClass}>
            <Check aria-hidden="true" className="size-4 shrink-0 text-ink" />
            In your enquiry list
          </p>
        )}
      </div>

      {inList && (
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <button
            ref={removeRef}
            type="button"
            onClick={() => {
              pendingFocus.current = "remove";
              remove(product);
            }}
            className={`inline-flex h-11 items-center ${inlineLinkClass}`}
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
      )}
    </article>
  );
}
