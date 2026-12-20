import { site } from "../../config/site";
import { Section } from "../ui/Section";

/** The stated strengths of the business, in the supplied words. */
export function WhyChooseUs() {
  return (
    <Section id="why-choose-us" labelledBy="why-heading" background="paper">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="why-photo-panel relative min-w-0 lg:col-span-5">
          <img
            src="/images/images.jpg"
            alt=""
            aria-hidden="true"
            width={2000}
            height={947}
            loading="lazy"
            decoding="async"
            className="photo-grade absolute inset-0 -z-20 hidden size-full object-cover object-bottom md:block"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-ink/65 md:block" />
          <div className="relative pb-4 md:p-10 lg:p-12 lg:pr-16">
            <h2 id="why-heading" tabIndex={-1} className="text-ink md:text-surface">
              Why choose us
            </h2>
            <span aria-hidden="true" className="mt-3 block h-[2px] w-16 bg-ink md:bg-surface" />
            <p className="mt-6 max-w-[34ch] text-lg text-ink md:text-surface">
              We supply industrial hardware and piping, welding supplies and safety equipment to
              plants, workshops and project sites.
            </p>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <ul className="grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-2">
            {site.strengths.map((strength) => (
              <li key={strength.title} className="min-w-0 border-t-2 border-ink pt-4">
                <h3 className="font-body text-title font-semibold leading-6 text-ink">
                  {strength.title}
                </h3>
                <p className="mt-1.5 max-w-[60ch] text-base text-muted">{strength.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
