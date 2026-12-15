import { business } from "../../config/business";
import { site } from "../../config/site";

/** The stated strengths of the business, in the supplied words. */
export function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="mx-auto max-w-page px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <h2 id="why-heading" tabIndex={-1}>
        Why choose us
      </h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <p>
            {business.name} is an industrial trader and distributor in GIDC, Vapi. Proprietor:{" "}
            {business.proprietor}.
          </p>
          <p className="mt-3">{site.footerDescription}</p>
        </div>
        <ul className="list-none space-y-2 p-0">
          {site.strengths.map((strength) => (
            <li key={strength} className="border-b border-line pb-2 font-medium">
              {strength}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
