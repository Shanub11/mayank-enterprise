import { site } from "../../config/site";
import { SectionHeader } from "./SectionHeader";

/** The industries the business serves, in a bordered text grid. */
export function IndustriesServed() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="border-y border-line bg-surface py-section-mobile md:py-section-desktop"
    >
      <div className="mx-auto max-w-page px-gutter-sm">
        <SectionHeader headingId="industries-heading" title="Industries we serve" />
        <ul className="grid list-none grid-cols-2 gap-px overflow-hidden rounded-plate border border-line bg-line p-0 md:grid-cols-3">
          {site.industriesServed.map((industry) => (
            <li
              key={industry}
              className="flex items-center bg-surface px-4 py-3.5 text-base text-ink"
            >
              {industry}
            </li>
          ))}
          {site.industriesServed.length % 2 === 1 && (
            <li aria-hidden="true" className="bg-surface md:hidden" />
          )}
        </ul>
      </div>
    </section>
  );
}
