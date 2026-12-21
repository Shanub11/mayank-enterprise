export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "primary-inverse"
  | "secondary-inverse"
  | "onDark";

interface ButtonOptions {
  className?: string;
  /** Dense in-card action: 44px tall. */
  compact?: boolean;
  /** Hero action: 48px tall, 4px radius, 1.25rem side padding. */
  hero?: boolean;
  /** Soft corners for buttons inside the contact cards. */
  shape?: "default" | "soft";
}

const baseClass =
  "inline-flex items-center justify-center gap-2 font-semibold transition-ui disabled:pointer-events-none disabled:opacity-40";
const shapeClass = {
  default: "rounded-sm",
  soft: "rounded-field",
};
const sizeClass = {
  regular: "h-12 px-6 text-button",
  compact: "h-11 px-4 text-meta",
  hero: "h-12 px-5 text-button",
};
const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-ink text-surface hover:bg-ink-hover active:bg-ink-pressed",
  secondary: "border border-ink bg-transparent text-ink hover:bg-ink/[0.06]",
  accent: "border border-accent bg-accent text-surface hover:bg-accent-hover",
  "primary-inverse": "bg-surface text-ink hover:bg-raised",
  "secondary-inverse": "border border-surface bg-transparent text-surface hover:bg-surface/10",
  onDark: "border border-surface/70 bg-transparent text-surface hover:bg-surface/10",
};

/** Shared classes for the primary, secondary, accent and inverse buttons. */
export function buttonClass(variant: ButtonVariant, options: ButtonOptions = {}): string {
  const size = options.hero ? "hero" : options.compact ? "compact" : "regular";
  const shape = options.shape ?? "default";
  // One radius per button: hero keeps its rounded-md unless a soft shape is asked for.
  const radius = options.hero && shape === "default" ? "rounded-md" : shapeClass[shape];
  return [baseClass, radius, sizeClass[size], variantClass[variant], options.className]
    .filter(Boolean)
    .join(" ");
}

/** Inline link on light surfaces: ink, 1px underline 3px offset, 2px on hover. */
export const inlineLinkClass =
  "text-ink underline decoration-1 underline-offset-[3px] hover:decoration-2 transition-ui";

/** Inline link on ink surfaces: same underline, on-ink colour. */
export const inlineLinkOnInkClass =
  "text-on-ink underline decoration-1 underline-offset-[3px] hover:decoration-2 transition-ui";