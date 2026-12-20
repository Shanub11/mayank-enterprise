import type { Category, ProductCategory, ProductCategorySlug } from "../types";

/**
 * The four main categories. Plain bold text in the UI.
 * Category photographs live in public/images and are shown in the homepage category cards.
 */
export const productCategories: readonly ProductCategory[] = [
  {
    slug: "industrial-hardware",
    name: "Industrial Hardware",
    description:
      "Pipes and tubes, fittings and flanges, valves and flow meters, structural steel, fasteners and hydraulic accessories.",
    order: 1,
    image: {
      // TODO(confirm): this photo should show pipes, valves or flanges; owner deliverable.
      src: "/images/industrial_hardware_img.webp",
      alt: "An assortment of machined brass and metal fittings, adapters and pins on a white background.",
      width: 640,
      height: 480,
    },
  },
  {
    slug: "welding-consumables",
    name: "Welding Consumables",
    description: "Welding electrodes, MIG, TIG and flux-cored wires, and welding accessories.",
    order: 2,
    image: {
      src: "/images/welding_consumables_img.webp",
      alt: "A welder at work with a bright arc and flying sparks.",
      width: 764,
      height: 401,
    },
  },
  {
    slug: "safety-accessories",
    name: "Safety Accessories",
    description: "Personal protective equipment for welding and industrial work.",
    order: 3,
    image: {
      src: "/images/safety_accessories_img.webp",
      alt: "Safety boots, a yellow hard hat, earmuffs, goggles, a respirator and gloves on a wooden surface.",
      width: 612,
      height: 408,
    },
  },
  {
    slug: "machines-and-equipment",
    name: "Machines and Equipment",
    description:
      "Welding machines, automation equipment, cutting equipment and gas systems, abrasives and grinding products.",
    order: 4,
    image: {
      src: "/images/machines_and_equipment_img.webp",
      alt: "A worker using an angle grinder on metal, with sparks flying.",
      width: 612,
      height: 408,
    },
  },
];

/**
 * The 14 supplied catalogue categories, each used as a subcategory of one main
 * category. `order` is the position inside its main category.
 */
export const categories: readonly Category[] = [
  {
    id: "industrial-pipes-and-tubes",
    name: "Industrial Pipes and Tubes",
    category: "industrial-hardware",
    order: 1,
  },
  {
    id: "pipe-fittings-and-flanges",
    name: "Pipe Fittings and Flanges",
    category: "industrial-hardware",
    order: 2,
  },
  {
    id: "industrial-valves-and-flow-meters",
    name: "Industrial Valves and Flow Meters",
    category: "industrial-hardware",
    order: 3,
  },
  {
    id: "structural-steel",
    name: "Structural Steel",
    category: "industrial-hardware",
    order: 4,
  },
  {
    id: "fasteners-and-anchor-hardware",
    name: "Fasteners and Anchor Hardware",
    category: "industrial-hardware",
    order: 5,
  },
  {
    id: "hydraulic-accessories-and-seals",
    name: "Hydraulic Accessories and Seals",
    category: "industrial-hardware",
    order: 6,
  },
  {
    id: "welding-electrodes",
    name: "Welding Electrodes",
    category: "welding-consumables",
    order: 1,
  },
  {
    id: "mig-tig-and-flux-cored-wires",
    name: "MIG, TIG and Flux-Cored Wires",
    category: "welding-consumables",
    order: 2,
  },
  {
    id: "welding-accessories",
    name: "Welding Accessories",
    category: "welding-consumables",
    order: 3,
  },
  {
    id: "abrasives-and-grinding-products",
    name: "Abrasives and Grinding Products",
    category: "machines-and-equipment",
    order: 4,
  },
  {
    id: "personal-protective-equipment-ppe",
    name: "Personal Protective Equipment (PPE)",
    category: "safety-accessories",
    order: 1,
  },
  {
    id: "welding-machines",
    name: "Welding Machines",
    category: "machines-and-equipment",
    order: 1,
  },
  {
    id: "welding-automation-and-productivity-equipment",
    name: "Welding Automation and Productivity Equipment",
    category: "machines-and-equipment",
    order: 2,
  },
  {
    id: "cutting-equipment-and-gas-systems",
    name: "Cutting Equipment and Gas Systems",
    category: "machines-and-equipment",
    order: 3,
  },
];

/** True when the value is one of the four main category slugs. */
export function isProductCategorySlug(value: string): value is ProductCategorySlug {
  return productCategories.some((category) => category.slug === value);
}
