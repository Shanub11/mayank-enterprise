import type { ReactNode } from "react";

type SectionBackground = "paper" | "paper-warm" | "surface" | "ink";

const backgroundClass: Record<SectionBackground, string> = {
  paper: "bg-paper text-ink",
  "paper-warm": "bg-paper-warm text-ink",
  surface: "bg-surface text-ink",
  ink: "on-ink-surface bg-ink text-surface",
};

const paddingClass = {
  section: "py-section-mobile md:py-section-desktop",
  band: "py-12 md:py-18",
  none: "",
};

interface SectionProps {
  id?: string;
  labelledBy?: string;
  background?: SectionBackground;
  borderTop?: boolean;
  padding?: keyof typeof paddingClass;
  container?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Shared homepage section shell: background, boundary hairline, padding, gutter and 1200px container. */
export function Section({
  id,
  labelledBy,
  background = "paper",
  borderTop = true,
  padding = "section",
  container = true,
  className,
  containerClassName,
  children,
}: SectionProps) {
  const outer = [
    "scroll-mt-15 md:scroll-mt-18",
    backgroundClass[background],
    borderTop ? "border-t border-line" : "",
    paddingClass[padding],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} aria-labelledby={labelledBy} className={outer}>
      {container ? (
        <div
          className={["mx-auto w-full max-w-page px-gutter-sm", containerClassName]
            .filter(Boolean)
            .join(" ")}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </section>
  );
}
