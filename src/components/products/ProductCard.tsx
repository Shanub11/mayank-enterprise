import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useEnquiry } from "../../state/EnquiryContext";
import type { Product } from "../../types";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";

const compactHeight = "h-11 pointer-fine:h-9";
const addButtonClass = `inline-flex ${compactHeight} items-center rounded-control bg-rust px-2.5 text-sm font-medium text-surface transition-colors duration-150 hover:bg-rust-dark`;
const quietButtonClass = `inline-flex ${compactHeight} items-center text-sm font-medium text-navy underline underline-offset-2`;
const cardClass =
  "rounded-plate border border-line bg-surface transition-colors duration-150 hover:border-navy focus-within:border-navy";

/** One catalogue card: horizontal on small phones, vertical from 480px. */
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

  const action = (
    <>
      {!inList && (
        <button
          ref={addRef}
          type="button"
          onClick={() => {
            pendingFocus.current = "add";
            add(product);
          }}
          className={addButtonClass}
        >
          Add to enquiry
          <span className="sr-only"> {product.name}</span>
        </button>
      )}
      {inList && (
        <>
          <p
            className={`inline-flex ${compactHeight} items-center gap-1.5 rounded-control border border-line bg-surface px-2.5 text-xs font-medium`}
          >
            <Check aria-hidden="true" className="size-3.5 text-mint" />
            In your enquiry list
          </p>
          <button
            ref={removeRef}
            type="button"
            onClick={() => {
              pendingFocus.current = "remove";
              remove(product);
            }}
            className={quietButtonClass}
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
      )}
    </>
  );

  return (
    <article className={`flex h-full flex-row overflow-hidden min-[480px]:flex-col ${cardClass}`}>
      <div className="relative size-[88px] shrink-0 overflow-hidden border-r border-line bg-raised min-[480px]:h-40 min-[480px]:w-full min-[480px]:border-r-0 min-[480px]:border-b">
        <ProductImage product={product} shape="tile" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3.5">
        <p className="truncate text-xs leading-tight text-muted">{product.subcategory}</p>
        <h3 className="mt-1 line-clamp-2 break-words text-base leading-heading">{product.name}</h3>
        {product.shortDescription && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-muted">
            {product.shortDescription}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-1 gap-y-2 pt-3">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex h-11 items-center text-sm font-medium text-navy underline underline-offset-2 pointer-fine:h-9"
          >
            View details
            <span className="sr-only"> of {product.name}</span>
          </Link>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-2">{action}</div>
        </div>
      </div>
    </article>
  );
}
