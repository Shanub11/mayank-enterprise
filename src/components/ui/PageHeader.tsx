import { Link } from "react-router-dom";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  breadcrumbs: readonly BreadcrumbItem[];
  title?: string;
  description?: string;
  meta?: string;
}

/**
 * Shared inner-page header: breadcrumb (13px muted), optional 30px h1,
 * optional 15px muted intro (max 640px), and 32px/40px top / 24px bottom padding.
 */
export function PageHeader({ breadcrumbs, title, description, meta }: PageHeaderProps) {
  return (
    <div className="pt-8 pb-6 md:pt-10">
      <nav aria-label="Breadcrumb">
        <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 gap-y-1 p-0 text-sm text-muted">
          {breadcrumbs.map((crumb, index) => (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.to ? (
                <Link
                  to={crumb.to}
                  className="underline-offset-2 transition-colors duration-150 hover:text-ink hover:underline"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-ink">
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      {title && (
        <h1 tabIndex={-1} className="mt-3 text-[1.875rem] leading-heading">
          {title}
        </h1>
      )}
      {description && (
        <p className="mt-2 max-w-[640px] text-base text-muted">{description}</p>
      )}
      {meta && <p className="mt-2 text-sm text-muted">{meta}</p>}
    </div>
  );
}
