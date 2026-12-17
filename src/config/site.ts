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

export interface HeroImage {
  /** Base path without suffix: renders -800/1200/1600.webp and -1200.jpg fallback. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for keeping the subject in frame when cropped. */
  objectPosition: string;
}

export interface Site {
  navigation: readonly NavItem[];
  /** Footer quick links: existing pages and sections only. */
  footerQuickLinks: readonly NavItem[];
  /** Hero photograph. Falls back to the navy category panel if empty or failed. */
  // TODO(confirm): add cover-800.webp, cover-1200.webp, cover-1600.webp and cover-1200.jpg under public/images/.
  heroImage?: HeroImage;
  /** One sentence, built only from facts in docs/PROJECT_BRIEF.md section 1. */
  footerDescription: string;
  hero: HeroContent;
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
  footerQuickLinks: [
    { label: "Home", to: "/" },
    { label: "Products", to: "/products" },
    { label: "Categories", to: "/#categories" },
    { label: "Why choose us", to: "/#why-choose-us" },
    { label: "Contact", to: "/#contact" },
    { label: "Enquiry list", to: "/enquiry" },
  ],
  heroImage: {
    src: "/images/cover",
    alt: "Welder working on industrial pipework",
    width: 1600,
    height: 899,
    objectPosition: "42% 50%",
  },
  footerDescription:
    "Industrial trader and distributor of piping, valves, structural steel, fasteners, welding supplies, abrasives and safety equipment in GIDC, Vapi.",
  hero: {
    headline:
      "Industrial piping, valves, welding supplies and safety equipment from GIDC, Vapi",
    text: "Industrial piping, valves, structural steel, fasteners, welding consumables and machinery, automation equipment, cutting tools, abrasives and PPE.",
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
