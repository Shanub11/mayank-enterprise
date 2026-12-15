import { Check } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getCategory } from "../../lib/catalogue";
import { useEnquiry } from "../../state/EnquiryContext";
import type { Product } from "../../types";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";

const addButtonClass =
  "inline-flex min-h-11 items-center gap-2 rounded-control bg-gold px-4 text-sm font-medium text-forest-deep";

/** One catalogue card. The variant is chosen later, in the detail view. */
export function ProductCard({ product }: { product: Product }) {
  const { items, add, remove, setQuantity } = useEnquiry();
  const category = getCategory(product.categoryId);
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
    <article className="flex h-full flex-col rounded-plate border border-weld bg-surface transition-colors duration-150 hover:border-edge focus-within:border-edge">
      <ProductImage product={product} />

      <div className="flex flex-1 flex-col p-4">
        {category && <p className="text-sm text-muted">{category.name}</p>}
        <h3 className="mt-1 break-words font-heading">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm">{product.shortDescription}</p>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-2"
          >
            View details
            <span className="sr-only"> of {product.name}</span>
          </Link>
          {!inList && (
            <button
              ref={addRef}
              type="button"
              onClick={() => {
                pendingFocus.current = "add";
                add(product);
              }}
              className={`${addButtonClass} ml-auto`}
            >
              Add to enquiry
              <span className="sr-only"> {product.name}</span>
            </button>
          )}
          {inList && (
            <p className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-control border border-edge bg-surface px-4 text-sm font-medium">
              <Check aria-hidden="true" className="size-4" />
              In your enquiry list
            </p>
          )}
        </div>

        {inList && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              ref={removeRef}
              type="button"
              onClick={() => {
                pendingFocus.current = "remove";
                remove(product);
              }}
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
          </div>
        )}
      </div>
    </article>
  );
}
