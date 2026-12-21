import { BadgeIndianRupee, Factory, ShieldCheck, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "../../config/site";
import { Section } from "../ui/Section";

const eyebrowClass =
  "text-meta font-semibold uppercase tracking-[0.08em] text-accent-light"; // guardrail-allow: short section eyebrow is uppercase, as in the supplied design

const STRENGTH_ICONS: Record<string, LucideIcon> = {
  "Genuine materials": ShieldCheck,
  "Competitive pricing": BadgeIndianRupee,
  "Manufacturer sourcing": Factory,
  "Timely dispatch": Truck,
};

/** The stated strengths of the business, in the supplied words. */
export function WhyChooseUs() {
  return (
    <Section
      id="why-choose-us"
      labelledBy="why-heading"
      background="paper-warm"
      borderTop={false}
      className="border-y border-line"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="relative flex min-h-[360px] min-w-0 flex-col justify-center overflow-hidden rounded-card bg-ink lg:col-span-5 lg:min-h-[420px]">
          <img
            src="/images/images.jpg"
            alt=""
            aria-hidden="true"
            width={2000}
            height={947}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 hidden size-full object-cover opacity-40 md:block"
          />
          <div className="relative p-8 lg:p-10">
            <p className={eyebrowClass}>Our commitment</p>
            <h2 id="why-heading" tabIndex={-1} className="mt-2 text-surface">
              Why choose us
            </h2>
            <span aria-hidden="true" className="mt-4 block h-1 w-12 bg-accent" />
            <p className="mt-5 max-w-[34ch] text-base text-on-ink">
              We supply industrial hardware and piping, welding supplies and safety equipment to
              plants, workshops and project sites.
            </p>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <ul className="grid h-full list-none auto-rows-fr grid-cols-1 gap-5 p-0 sm:grid-cols-2">
            {site.strengths.map((strength) => {
              const Icon = STRENGTH_ICONS[strength.title] ?? ShieldCheck;
              return (
                <li
                  key={strength.title}
                  className="flex min-w-0 flex-col rounded-card border border-line bg-surface p-7 transition-colors duration-150 hover:bg-surface"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 shrink-0 items-center justify-center rounded-panel border border-accent-border bg-accent-tint"
                  >
                    <Icon className="size-6 text-accent" />
                  </span>
                  <h3 className="mt-5 font-body text-title font-semibold text-ink">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{strength.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
