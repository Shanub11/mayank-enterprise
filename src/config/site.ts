/** Site copy and navigation. Business facts stay in config/business.ts. */

export interface NavItem {
  label: string;
  /** Router path, with an optional #anchor for home sections. */
  to: string;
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
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "Categories", to: "/#categories" },
    { label: "Contact", to: "/#contact" },
  ],
  footerDescription:
    "Industrial trader and distributor of piping, valves, structural steel, fasteners, welding supplies, abrasives and safety equipment in GIDC, Vapi.",
  hero: {
    headline:
      "Industrial piping, valves, welding supplies and safety equipment from GIDC, Vapi",
    text: "Mayank Enterprise supplies industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE.",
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
