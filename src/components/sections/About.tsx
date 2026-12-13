import { business } from "../../config/business";
import { site } from "../../config/site";

const listClass = "mt-3 space-y-1 text-sm";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-page scroll-mt-16 px-gutter-sm py-section-mobile md:scroll-mt-20 md:py-section-desktop"
    >
      <h2 id="about-heading">About</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <p>{site.about.paragraph}</p>
          <p className="mt-4">Proprietor: {business.proprietor}</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h3>Industries we serve</h3>
            <ul className={listClass}>
              {site.industriesServed.map((industry) => (
                <li key={industry}>{industry}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Strengths</h3>
            <ul className={listClass}>
              {site.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
