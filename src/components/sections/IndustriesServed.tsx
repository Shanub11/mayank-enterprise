import {
  Boxes,
  Building2,
  Cog,
  Droplets,
  Flame,
  FlaskConical,
  HardHat,
  Layers,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { site } from "../../config/site";
import { Section } from "../ui/Section";
import { SectionHeader } from "./SectionHeader";

const INDUSTRY_ICONS: Record<string, LucideIcon> = {
  "Fabrication shops": Wrench,
  "Heavy engineering": Cog,
  "Paper mills": Layers,
  "Polymer manufacturing": Boxes,
  "Chemical and petrochemical industries": Flame,
  "Pharmaceutical units": FlaskConical,
  "Textiles and dyeing units": Droplets,
  "EPC contractors": Building2,
  "Infrastructure projects": HardHat,
};

/** The industries the business serves, as cards in a 1 / 2 / 3 column grid. */
export function IndustriesServed() {
  return (
    <Section
      id="industries"
      labelledBy="industries-heading"
      background="paper-warm"
      className="border-b border-line"
    >
      <SectionHeader
        headingId="industries-heading"
        eyebrow="Sectors supplied"
        title="Industries we serve"
        description="Typical supplies for the industries we work with."
        className="mb-8"
      />
      <ul className="grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2 lg:grid-cols-3">
        {site.industriesServed.map((industry) => {
          const Icon = INDUSTRY_ICONS[industry.name] ?? Wrench;
          return (
            <li
              key={industry.name}
              className="group flex min-w-0 gap-4 rounded-card border border-line bg-surface p-6 transition-colors duration-150 hover:border-accent/50"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-panel bg-tint text-ink transition-colors duration-150 group-hover:bg-accent-tint group-hover:text-accent"
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="font-body text-title font-semibold leading-6 text-ink">
                  {industry.name}
                </h3>
                <p className="mt-1 text-meta text-muted">{industry.supplies}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
