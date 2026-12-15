/** A tel: link for a display number, with the spaces removed. */
export function telHref(displayNumber: string): string {
  return `tel:${displayNumber.replace(/\s+/g, "")}`;
}

/** The parts of a mouse event that tell a plain left click from a modified one. */
export interface ClickModifiers {
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
}

/**
 * True for a plain left click. A modified click or a middle click keeps the
 * browser's own behaviour: new tab, new window, download.
 */
export function isPlainLeftClick(event: ClickModifiers): boolean {
  return (
    event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey
  );
}
