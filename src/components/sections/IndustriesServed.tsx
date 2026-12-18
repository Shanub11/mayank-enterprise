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
        <SectionHeader headingId="industries-heading" title="Industries we serve" className="mb-2" />
        <p className="mb-8 max-w-[60ch] text-base text-muted">
          Typical supplies for the industries we work with.
        </p>
        <ul className="grid list-none grid-cols-1 gap-px overflow-hidden rounded-plate border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-3">
          {site.industriesServed.map((industry) => (
            <li key={industry.name} className="bg-surface p-5">
              <h3 className="text-base font-semibold text-ink">{industry.name}</h3>
              <p className="mt-1.5 text-base text-muted">{industry.supplies}</p>
            </li>
          ))}
          {site.industriesServed.length % 2 === 1 && (
            <li aria-hidden="true" className="hidden bg-surface sm:block lg:hidden" />
          )}
        </ul>
      </div>
    </section>
  );
}
