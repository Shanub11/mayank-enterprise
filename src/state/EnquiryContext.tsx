import { createContext, useCallback, useContext, useMemo, useReducer, useRef, useState } from "react";
import type { ReactNode } from "react";
import { loadBasket, saveBasket } from "../lib/basketStorage";
import type { StorageLike } from "../lib/basketStorage";
import type { EnquiryItem, Product } from "../types";
import { enquiryReducer, getStatusMessage } from "./enquiryReducer";
import type { EnquiryAction, EnquiryState } from "./enquiryReducer";

export interface EnquiryContextValue {
  items: readonly EnquiryItem[];
  count: number;
  isInBasket: (productId: string) => boolean;
  /** False when the browser refused storage, so the list is memory-only. */
  persistent: boolean;
  /** Text for the polite aria-live region. Empty when nothing changed. */
  status: string;
  add: (product: Product) => void;
  remove: (product: Product) => void;
  setQuantity: (product: Product, quantity: number) => void;
  setVariant: (product: Product, variantId: string | null) => void;
  clear: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export interface EnquiryProviderProps {
  catalogue: readonly Product[];
  /** Omit to use window.localStorage; tests pass a fake. */
  storage?: StorageLike | null;
  children: ReactNode;
}

/**
 * Holds the enquiry list. A thin wrapper around the pure reducer and storage:
 * each action runs the reducer, then saves the new list to storage.
 */
export function EnquiryProvider({ catalogue, storage, children }: EnquiryProviderProps) {
  const [initial] = useState(() => loadBasket(catalogue, storage));
  const [state, dispatch] = useReducer(
    enquiryReducer,
    initial.items,
    (items): EnquiryState => ({ items }),
  );
  const [persistent, setPersistent] = useState(initial.persistent);
  // The ref mirrors the reducer state: both advance by the same action in `run`.
  // Keep `dispatch` private so no caller can change the state without saving it.
  const stateRef = useRef<EnquiryState>(state);

  const run = useCallback(
    (action: EnquiryAction) => {
      const next = enquiryReducer(stateRef.current, action);
      // An action that changes nothing keeps the list and skips the write.
      if (next === stateRef.current) return;
      stateRef.current = next;
      dispatch(action);
      setPersistent(saveBasket(next.items, storage));
    },
    [storage],
  );

  const add = useCallback((product: Product) => run({ type: "add", product }), [run]);
  const remove = useCallback((product: Product) => run({ type: "remove", product }), [run]);
  const setQuantity = useCallback(
    (product: Product, quantity: number) => run({ type: "changeQuantity", product, quantity }),
    [run],
  );
  const setVariant = useCallback(
    (product: Product, variantId: string | null) =>
      run({ type: "changeVariant", product, variantId }),
    [run],
  );
  const clear = useCallback(() => run({ type: "clear" }), [run]);

  const isInBasket = useCallback(
    (productId: string) => state.items.some((item) => item.productId === productId),
    [state.items],
  );

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items: state.items,
      count: state.items.length,
      isInBasket,
      persistent,
      status: getStatusMessage(state),
      add,
      remove,
      setQuantity,
      setVariant,
      clear,
    }),
    [state, isInBasket, persistent, add, remove, setQuantity, setVariant, clear],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}
