import { Link } from "react-router-dom";

interface SectionHeaderProps {
  headingId: string;
  title: string;
  description?: string;
  link?: {
    label: string;
    to: string;
  };
  className?: string;
}

/** Shared section heading: h2 left, optional 560px muted line, optional right text link. */
export function SectionHeader({
  headingId,
  title,
  description,
  link,
  className = "mb-6",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-x-4 gap-y-2 ${className}`}>
      <div className="min-w-0">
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
          className="inline-flex min-h-11 shrink-0 items-center text-ui font-medium text-navy underline underline-offset-2 transition-colors duration-150 hover:text-rust"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}
