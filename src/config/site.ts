/** Site copy and navigation. Business facts stay in config/business.ts. */

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  // TODO(confirm): owner to approve the headline
  headline: string;
  text: string;
}

export interface AboutContent {
  paragraph: string;
}

export interface Site {
  navigation: readonly NavItem[];
  /** One sentence, built only from facts in docs/PROJECT_BRIEF.md section 1. */
  footerDescription: string;
  hero: HeroContent;
  about: AboutContent;
  industriesServed: readonly string[];
  strengths: readonly string[];
}

export const site: Site = {
  navigation: [
    { label: "Products", href: "#products" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  footerDescription:
    "Industrial trader and distributor of piping, valves, structural steel, fasteners, welding supplies, abrasives and safety equipment in GIDC, Vapi.",
  hero: {
    headline:
      "Industrial piping, valves, welding supplies and safety equipment from GIDC, Vapi",
    text: "Mayank Enterprise supplies pipes and fittings, valves, structural steel, fasteners, welding consumables and machines, abrasives and personal protective equipment to fabrication shops, heavy engineering, chemical and pharmaceutical units and EPC contractors. Select the products you need and send one enquiry for a quotation.",
  },
  about: {
    paragraph:
      "Mayank Enterprise is an industrial trader and distributor based in GIDC, Vapi, Gujarat. The business supplies industrial piping systems, valves, structural steel, fasteners, welding consumables, welding machinery, automation equipment, cutting tools, abrasives and personal protective equipment.",
  },
  industriesServed: [
    "Fabrication shops",
    "Heavy engineering",
    "Paper mills",
    "Polymer manufacturing",
    "Chemical and petrochemical industries",
    "Pharmaceutical units",
    "Textiles",
    "EPC contractors",
    "Infrastructure projects",
  ],
  // TODO(confirm): owner to explain "quality authentication" and "applicable industrial standards"; the words are used as supplied.
  strengths: [
    "Genuine materials",
    "Quality authentication",
    "Applicable industrial standards",
    "Competitive pricing",
    "Manufacturer sourcing",
    "Timely dispatch",
  ],
};
