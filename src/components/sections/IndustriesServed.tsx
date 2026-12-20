import { site } from "../../config/site";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

/** The industries the business serves, in a two-column hairline list from lg up. */
export function IndustriesServed() {
  return (
    <Section labelledBy="industries-heading" background="surface">
      <SectionHeader headingId="industries-heading" title="Industries we serve" className="mb-2" />
      <p className="mb-8 max-w-[60ch] text-base text-muted">
        Typical supplies for the industries we work with.
      </p>
      <ul className="grid list-none grid-cols-1 p-0 lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-5 lg:gap-x-12">
        {site.industriesServed.map((industry, index) => (
          <li
            key={industry.name}
            className={`border-t border-line py-4 first:border-t-0 ${
              index === 5 ? "lg:border-t-0" : ""
            }`}
          >
            <h3 className="font-body text-title font-semibold leading-6 text-ink">
              {industry.name}
            </h3>
            <p className="mt-1 text-base text-muted">{industry.supplies}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
