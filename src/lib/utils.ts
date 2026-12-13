/** A tel: link for a display number, with the spaces removed. */
export function telHref(displayNumber: string): string {
  return `tel:${displayNumber.replace(/\s+/g, "")}`;
}
