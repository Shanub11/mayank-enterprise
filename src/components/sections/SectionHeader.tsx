import { Link } from "react-router-dom";
import { inlineLinkClass } from "../ui/Button";

const eyebrowClass =
  "text-meta font-semibold uppercase tracking-[0.08em] text-accent-hover"; // guardrail-allow: short section eyebrow is uppercase, as in the supplied design

interface SectionHeaderProps {
  headingId: string;
  title: string;
  eyebrow?: string;
  description?: string;
  link?: {
    label: string;
    to: string;
  };
  className?: string;
}

/** Shared section heading: optional eyebrow, h2 left, optional muted line, optional right text link. */
export function SectionHeader({
  headingId,
  title,
  eyebrow,
  description,
  link,
  className = "mb-6",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-4 gap-y-2 ${className}`}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 flex items-center gap-2">
            <span aria-hidden="true" className="h-0.5 w-6 shrink-0 bg-accent" />
            <span className={eyebrowClass}>{eyebrow}</span>
          </p>
        )}
        <h2 id={headingId} tabIndex={-1}>
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-[560px] text-sm text-muted">{description}</p>
        )}
      </div>
      {link && (
        <Link
          to={link.to}
          className={`inline-flex min-h-11 shrink-0 items-center text-base font-medium ${inlineLinkClass}`}
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
