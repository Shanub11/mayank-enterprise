/** Enquiry quantity limits, shared by the reducer, storage and the UI. */
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 9999;

/** Round to a whole number and keep it inside MIN_QUANTITY..MAX_QUANTITY. */
export function clampQuantity(value: number): number {
  if (!Number.isFinite(value)) return MIN_QUANTITY;
  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.round(value)));
}

/** True for a whole number inside the allowed range. */
export function isValidQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= MIN_QUANTITY && value <= MAX_QUANTITY;
}
