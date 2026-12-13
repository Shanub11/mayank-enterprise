import type { Category, Section } from "../types";

/** Four customer-facing sections (PROJECT_BRIEF section 4). Plain bold text in the UI. */
export const sections: readonly Section[] = [
  { id: "industrial-hardware", name: "Industrial hardware", order: 1 },
  { id: "welding-consumables", name: "Welding consumables", order: 2 },
  { id: "safety-accessories", name: "Safety accessories", order: 3 },
  { id: "power-tools", name: "Power tools", order: 4 },
];

/**
 * The 14 supplied categories. `order` is the position inside its own section, so a
 * change of grouping stays a one-line edit here.
 */
export const categories: readonly Category[] = [
  {
    id: "industrial-pipes-and-tubes",
    name: "Industrial Pipes and Tubes",
    sectionId: "industrial-hardware",
    order: 1,
  },
  {
    id: "pipe-fittings-and-flanges",
    name: "Pipe Fittings and Flanges",
    sectionId: "industrial-hardware",
    order: 2,
  },
  {
    id: "industrial-valves-and-flow-meters",
    name: "Industrial Valves and Flow Meters",
    sectionId: "industrial-hardware",
    order: 3,
  },
  {
    id: "structural-steel",
    name: "Structural Steel",
    sectionId: "industrial-hardware",
    order: 4,
  },
  {
    id: "fasteners-and-anchor-hardware",
    name: "Fasteners and Anchor Hardware",
    sectionId: "industrial-hardware",
    order: 5,
  },
  {
    id: "hydraulic-accessories-and-seals",
    name: "Hydraulic Accessories and Seals",
    sectionId: "industrial-hardware",
    order: 6,
  },
  {
    id: "welding-electrodes",
    name: "Welding Electrodes",
    sectionId: "welding-consumables",
    order: 1,
  },
  {
    id: "mig-tig-and-flux-cored-wires",
    name: "MIG, TIG and Flux-Cored Wires",
    sectionId: "welding-consumables",
    order: 2,
  },
  // TODO(confirm): section placement of the next two categories and the three below in "Power tools".
  {
    id: "welding-accessories",
    name: "Welding Accessories",
    sectionId: "welding-consumables",
    order: 3,
  },
  {
    id: "abrasives-and-grinding-products",
    name: "Abrasives and Grinding Products",
    sectionId: "welding-consumables",
    order: 4,
  },
  {
    id: "personal-protective-equipment-ppe",
    name: "Personal Protective Equipment (PPE)",
    sectionId: "safety-accessories",
    order: 1,
  },
  {
    id: "welding-machines",
    name: "Welding Machines",
    sectionId: "power-tools",
    order: 1,
  },
  {
    id: "welding-automation-and-productivity-equipment",
    name: "Welding Automation and Productivity Equipment",
    sectionId: "power-tools",
    order: 2,
  },
  {
    id: "cutting-equipment-and-gas-systems",
    name: "Cutting Equipment and Gas Systems",
    sectionId: "power-tools",
    order: 3,
  },
];
