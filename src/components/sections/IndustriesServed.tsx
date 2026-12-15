import { site } from "../../config/site";

/** The industries the business serves, as a plain list. */
export function IndustriesServed() {
  return (
    <section
      aria-labelledby="industries-heading"
      className="border-t border-line bg-surface py-section-mobile md:py-section-desktop"
    >
      <div className="mx-auto max-w-page px-gutter-sm">
        <h2 id="industries-heading" tabIndex={-1}>
          Industries we serve
        </h2>
        <ul className="mt-6 grid list-none grid-cols-1 gap-x-10 gap-y-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {site.industriesServed.map((industry) => (
            <li key={industry} className="border-b border-line pb-2">
              {industry}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
