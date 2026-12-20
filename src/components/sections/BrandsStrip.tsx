import { brandGroups } from "../../config/site";
import { Section } from "../ui/Section";

const cellClass =
  "flex h-18 items-center justify-center bg-surface px-3 text-center font-body text-title font-semibold leading-6 text-ink"; // guardrail-allow: brand cells use centred text as specified in the task brief

/** Text-only strip of the brands the business supplies. */
export function BrandsStrip() {
  const brandNames = brandGroups.flatMap((group) => group.names);

  return (
    <Section labelledBy="brands-heading" background="surface">
      <h2
        id="brands-heading"
        tabIndex={-1}
        className="mb-4 font-body text-title font-semibold leading-6 text-ink"
      >
        Brands we supply
      </h2>
      <ul className="grid list-none grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line p-0 sm:grid-cols-3 lg:grid-cols-6">
        {brandNames.map((name) => (
          <li key={name} className={cellClass}>
            {name}
          </li>
        ))}
      </ul>
    </Section>
  );
}
