import { brandGroups } from "../../config/site";

const cellClass =
  "flex items-center justify-center bg-surface px-3 py-3.5 text-center text-base font-medium leading-ui text-ink text-balance"; // guardrail-allow: brand cells use centred text as specified in the task brief

/** Text-only strip of the brands the business supplies. */
export function BrandsStrip() {
  const brandNames = brandGroups.flatMap((group) => group.names);

  return (
    <section aria-labelledby="brands-heading" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-page px-gutter-sm py-5">
        <h2
          id="brands-heading"
          tabIndex={-1}
          className="mb-3 font-body text-sm font-semibold leading-ui text-muted"
        >
          Brands we supply
        </h2>
        <ul className="grid list-none grid-cols-2 gap-px overflow-hidden rounded-plate border border-line bg-line p-0 sm:grid-cols-3 lg:grid-cols-6">
          {brandNames.map((name) => (
            <li key={name} className={cellClass}>
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
