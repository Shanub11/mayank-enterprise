import { Factory, PackageCheck, Tag, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "../../config/site";

const STRENGTH_ICONS: Record<string, LucideIcon> = {
  "Genuine materials": PackageCheck,
  "Competitive pricing": Tag,
  "Manufacturer sourcing": Factory,
  "Timely dispatch": Truck,
};

/** The stated strengths of the business, in the supplied words. */
export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-heading"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-line py-section-mobile md:py-section-desktop"
    >
      <img
        src="/images/images.jpg"
        alt=""
        aria-hidden="true"
        width={2000}
        height={947}
        loading="lazy"
        decoding="async"
        className="hidden md:block absolute inset-0 -z-20 size-full object-cover object-bottom"
      />
      <div aria-hidden="true" className="hidden md:block absolute inset-0 -z-10 bg-cream/65" />
      <div className="mx-auto grid max-w-page grid-cols-1 items-start gap-10 px-gutter-sm lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-4">
          <h2 id="why-heading" tabIndex={-1}>
            Why choose us
          </h2>
          <span aria-hidden="true" className="mt-3 block h-[3px] w-16 bg-rust" />
          <p className="mt-6 max-w-[34ch] text-lg text-ink">
            We supply industrial hardware and piping, welding supplies and safety equipment to
            plants, workshops and project sites.
          </p>
        </div>
        <div className="min-w-0 lg:col-span-8">
          <ul className="list-none space-y-4 p-0">
            {site.strengths.map((strength) => {
              const Icon = STRENGTH_ICONS[strength.title] ?? PackageCheck;
              return (
                <li
                  key={strength.title}
                  className="flex items-start gap-4 rounded-plate border border-line bg-surface/90 p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-control border border-line bg-cream">
                    <Icon aria-hidden="true" className="size-6 text-rust" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-ink">{strength.title}</h3>
                    <p className="mt-1 max-w-[60ch] text-base text-muted">{strength.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
