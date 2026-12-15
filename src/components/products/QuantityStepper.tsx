import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import { MAX_QUANTITY, MIN_QUANTITY, clampQuantity } from "../../lib/quantity";
import type { Product } from "../../types";

interface QuantityStepperProps {
  product: Product;
  quantity: number;
  onChange: (quantity: number) => void;
}

const stepButtonClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-control border border-edge bg-surface text-ink";

/** Quantity for a product that asks for one. */
export function QuantityStepper({ product, quantity, onChange }: QuantityStepperProps) {
  const id = useId();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        Quantity
      </label>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label={`Decrease quantity of ${product.name}`}
          onClick={() => onChange(clampQuantity(quantity - 1))}
          className={stepButtonClass}
        >
          <Minus aria-hidden="true" className="size-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={MIN_QUANTITY}
          max={MAX_QUANTITY}
          value={quantity}
          onChange={(event) => onChange(clampQuantity(Number(event.target.value)))}
          className="spec-values h-11 w-16 rounded-control border border-edge bg-surface px-2 text-sm text-ink"
        />
        <button
          type="button"
          aria-label={`Increase quantity of ${product.name}`}
          onClick={() => onChange(clampQuantity(quantity + 1))}
          className={stepButtonClass}
        >
          <Plus aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  );
}
