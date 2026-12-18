import { Factory, PackageCheck, Tag, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "../../config/site";
import { SectionHeader } from "./SectionHeader";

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
      className="mx-auto max-w-page scroll-mt-20 px-gutter-sm py-section-mobile md:py-section-desktop"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="self-start lg:sticky lg:top-24 lg:col-span-4">
          <SectionHeader headingId="why-heading" title="Why choose us" className="mb-4" />
          <p className="max-w-[34ch] text-base text-muted">
            We supply industrial hardware and piping, welding supplies and safety equipment to
            plants, workshops and project sites.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ul className="list-none divide-y divide-line border-y border-line p-0">
            {site.strengths.map((strength) => {
              const Icon = STRENGTH_ICONS[strength.title] ?? PackageCheck;
              return (
                <li key={strength.title} className="flex gap-4 py-5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-control bg-tint">
                    <Icon aria-hidden="true" className="size-5 text-rust" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-ink">{strength.title}</h3>
                    <p className="mt-1.5 max-w-[60ch] text-base text-muted">{strength.detail}</p>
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
