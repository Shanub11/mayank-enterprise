/** Site copy and navigation. Business facts stay in config/business.ts. */

export interface NavItem {
  label: string;
  /** Router path, with an optional #anchor for home sections. */
  to: string;
}

export interface HeroContent {
  headline: string;
  text: string;
}

export interface BrandGroup {
  label: string;
  names: readonly string[];
  /** Short qualifier shown after the name, in muted text. */
  note?: string;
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
  /** Short business type line, used as the hero eyebrow and the header subline. */
  descriptor: string;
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

// TODO(confirm): owner must confirm he may name these brands, and whether "stockist" or "authorised dealer" is the right wording (see _source/catalogue/CONFIRM.md item 3).
export const brandGroups: readonly BrandGroup[] = [
  {
    label: "Pipes",
    names: ["Tata Pipes", "Jindal Pipes Ltd.", "Surya Pipes", "M.S.L Industries", "Asian Pipes"],
  },
  {
    label: "Valves",
    names: ["Zoloto Valves Ltd."],
    note: "stockist",
  },
];

export const site: Site = {
  descriptor: "Industrial trader and distributor",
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
    "Industrial trader and distributor of piping, valves, structural steel, fasteners, welding supplies, abrasives and safety equipment.",
  hero: {
    headline: "Industrial piping, valves, welding supplies and safety equipment",
    text: "Trader and distributor of piping, valves, structural steel, fasteners, welding consumables, machinery and safety equipment for fabrication, process and construction industries. Send your bill of materials for a quotation.",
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
  strengths: [
    "Genuine materials",
    "Competitive pricing",
    "Manufacturer sourcing",
    "Timely dispatch",
  ],
};
