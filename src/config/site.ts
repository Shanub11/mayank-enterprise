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

export interface Strength {
  title: string;
  detail: string;
}

export interface Industry {
  name: string;
  supplies: string;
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
  /** Short business type line, used as the header subline. */
  descriptor: string;
  navigation: readonly NavItem[];
  /** Footer quick links: existing pages and sections only. */
  footerQuickLinks: readonly NavItem[];
  /** Optional hero photograph. The hero stays text-only while this is unset. */
  heroImage?: HeroImage;
  /** One sentence, built only from facts in docs/PROJECT_BRIEF.md section 1. */
  footerDescription: string;
  hero: HeroContent;
  industriesServed: readonly Industry[];
  strengths: readonly Strength[];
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

export interface BrandLogo {
  src: string;
  width: number;
  height: number;
}

// TODO(confirm): owner confirms he is entitled to show these brand logos, and that
// "Jindal" in the brand list above is the company whose Jindal PVC Pipes logo is shown here.
// TODO(confirm): replace with the real M.S.L. Industries logo. Until then M.S.L Industries
// is listed without a logo entry and the brands strip shows its name as text.
export const brandLogos: Readonly<Partial<Record<string, BrandLogo>>> = {
  "Tata Pipes": { src: "/images/brands/tata-pipes.png", width: 218, height: 128 },
  "Jindal Pipes Ltd.": { src: "/images/brands/jindal-pipes.png", width: 215, height: 128 },
  "Surya Pipes": { src: "/images/brands/surya-pipes.png", width: 263, height: 128 },
  "Asian Pipes": { src: "/images/brands/asian-pipes.png", width: 288, height: 103 },
  "Zoloto Valves Ltd.": { src: "/images/brands/zoloto-valves.png", width: 277, height: 128 },
};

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
  // TODO(confirm): owner confirms this photo is his own or licensed for commercial use.
  heroImage: {
    src: "/images/cover",
    alt: "Worker in a welding helmet and blue gloves grinding a pipe joint, with sparks beside stainless steel pipes and a blue valve wheel",
    width: 1600,
    height: 899,
    objectPosition: "30% 50%",
  },
  footerDescription:
    "Industrial trader and distributor of piping, valves, structural steel, fasteners, welding supplies, abrasives and safety equipment.",
  hero: {
    headline: "Industrial piping, valves, welding supplies and safety equipment",
    text: "Trader and distributor of piping, valves, structural steel, fasteners, welding consumables, machinery and safety equipment for fabrication, process and construction industries. Send your bill of materials for a quotation.",
  },
  // TODO(confirm): supply lines are taken from the industry descriptions in the two catalogues; owner to approve.
  industriesServed: [
    { name: "Fabrication shops", supplies: "Welding consumables, machines, tools and PPE" },
    { name: "Heavy engineering", supplies: "Vessels, structural and machine framing" },
    {
      name: "Paper mills",
      supplies:
        "Pulp lines, steam and water piping, with maintenance welding, cutting and workshop tools",
    },
    {
      name: "Polymer manufacturing",
      supplies:
        "PP, HDPE and PVC process lines, with machine tooling, grinding and surface finishing",
    },
    {
      name: "Chemical and petrochemical industries",
      supplies: "Fluid handling and process lines, stainless steel welding and PPE",
    },
    { name: "Pharmaceutical units", supplies: "SS 304 and 316 pipelines and valves" },
    { name: "Textiles and dyeing units", supplies: "Hot water, effluent and high-temperature piping" },
    { name: "EPC contractors", supplies: "Turnkey pipelines and heavy structural framing" },
    { name: "Infrastructure projects", supplies: "Site welding, gas cutting and fall protection" },
  ],
  // TODO(confirm): details are paraphrased from the catalogues; owner to approve.
  strengths: [
    {
      title: "Genuine materials",
      detail:
        "Authentic products for industrial use, with piping and valves supplied under the brand names shown above.",
    },
    {
      title: "Competitive pricing",
      detail: "Send your product list or bill of materials and ask for a quotation.",
    },
    {
      title: "Manufacturer sourcing",
      detail: "Material is sourced from manufacturers and supplied to end-user industries.",
    },
    {
      title: "Timely dispatch",
      detail: "Prompt dispatch to plants, workshops and project sites.",
    },
  ],
};
