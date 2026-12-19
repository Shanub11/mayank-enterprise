export type ButtonVariant = "primary" | "secondary" | "primary-inverse" | "secondary-inverse";

interface ButtonOptions {
  className?: string;
  /** Dense in-card action: 44px tall, 36px on fine pointers. */
  compact?: boolean;
}

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-control font-medium transition-colors duration-150";
const sizeClass = {
  regular: "min-h-11 px-5 text-ui",
  compact: "h-11 px-2.5 text-sm pointer-fine:h-9",
};
const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-navy text-surface hover:bg-navy-light",
  secondary: "border border-navy bg-transparent text-navy hover:bg-cream",
  "primary-inverse": "bg-surface text-navy hover:bg-cream",
  "secondary-inverse": "border border-surface bg-transparent text-surface hover:bg-navy-light",
};

/** Shared classes for the primary and secondary buttons on light and navy surfaces. */
export function buttonClass(variant: ButtonVariant, options: ButtonOptions = {}): string {
  return [
    baseClass,
    sizeClass[options.compact ? "compact" : "regular"],
    variantClass[variant],
    options.className,
  ]
    .filter(Boolean)
    .join(" ");
}
