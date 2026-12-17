import {
  ClipboardCheck,
  Factory,
  PackageCheck,
  SlidersHorizontal,
  Tag,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "../../config/site";
import { SectionHeader } from "./SectionHeader";

// TODO(confirm): owner to explain "quality authentication" and "applicable industrial standards" (see src/config/site.ts).
const STRENGTH_ICONS: Record<string, LucideIcon> = {
  "Genuine materials": PackageCheck,
  "Quality authentication": ClipboardCheck,
  "Applicable industrial standards": SlidersHorizontal,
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
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeader headingId="why-heading" title="Why choose us" className="mb-0" />
        </div>
        <div className="lg:col-span-8">
          <ul className="grid list-none grid-cols-1 gap-px overflow-hidden rounded-plate border border-line bg-line p-0 sm:grid-cols-2">
            {site.strengths.map((strength) => {
              const Icon = STRENGTH_ICONS[strength] ?? PackageCheck;
              return (
                <li key={strength} className="flex items-center gap-3 bg-surface p-4">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-rust" />
                  <span className="text-base font-semibold text-ink">{strength}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
