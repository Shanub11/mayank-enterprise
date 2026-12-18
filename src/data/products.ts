import { brandGroups } from "../config/site";
import { categories } from "./categories";
import type { Product } from "../types";

/**
 * Source: the two supplied catalogues in _source/catalogue/ (Welding Catalog and
 * Final Catalog V2). Each entry is one product range exactly as the catalogues
 * list it. Wording is copied from the catalogues; nothing is invented.
 *
 * Images: every `images` list is empty on purpose. The card and detail view show
 * the quiet category placeholder until real photographs are added here as
 * { src, alt }.
 *
 * Quantity: `quantityEnabled` is left off everywhere because the catalogues give
 * no unit (nos, kg, metres). Customers state quantities in the enquiry message.
 *
 * Held back until the owner confirms them (see _source/catalogue/CONFIRM.md):
 * certification and approval statements, compliance standards, test claims and
 * technical claims. products.test.ts fails if any of those words reach this data.
 *
 * The id and slug come from the name, so renaming a product changes its link.
 */

function slug(text: string): string {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function variants(...names: string[]): NonNullable<Product["variants"]> {
    return names.map((name) => ({ id: slug(name), name }));
}

type Extras = Pick<Product, "variants" | "specifications" | "featured">;

const categoryById = new Map(categories.map((category) => [category.id, category]));

function entry(
    name: string,
    categoryId: string,
    shortDescription: string,
    extras: Extras = {},
): Product {
    const id = slug(name);
    const category = categoryById.get(categoryId);
    if (!category) {
        throw new Error(`Product "${name}" has an unknown categoryId "${categoryId}"`);
    }
    return {
        id,
        slug: id,
        name,
        categoryId,
        category: category.category,
        subcategory: category.name,
        shortDescription,
        images: [],
        ...extras,
    };
}

// Brand names come from src/config/site.ts so the brands strip and the product
// specifications always show the same list.
function brandNames(label: string): readonly string[] {
    const group = brandGroups.find((item) => item.label === label);
    if (!group) {
        throw new Error(`Missing brand group "${label}" in src/config/site.ts`);
    }
    return group.names;
}

// TODO(confirm): the catalogue lists Zoloto Valves Ltd. for the valve range as a whole.
const pipeBrands = brandNames("Pipes").join(", ");
const valveBrand = { label: "Brand", value: brandNames("Valves").join(", ") };

export const products: readonly Product[] = [
    // ---- Welding electrodes -------------------------------------------------
    entry(
        "MMA electrodes",
        "welding-electrodes",
        "E7018 (2.5, 3.15, 4.0mm), E6013, E-350 (4mm, 5mm), GL-601",
        {
            featured: true,
            variants: variants(
                "E7018, 2.5mm",
                "E7018, 3.15mm",
                "E7018, 4.0mm",
                "E6013",
                "E-350, 4mm",
                "E-350, 5mm",
                "GL-601",
            ),
        },
    ),
    entry(
        "Stainless steel electrodes",
        "welding-electrodes",
        "SS 308L, 309, 316 for chemical & process lines",
        { variants: variants("SS 308L", "SS 309", "SS 316") },
    ),
    entry(
        "Specialty electrodes",
        "welding-electrodes",
        "Cast Iron, Hardfacing & Gouging Electrodes",
        { variants: variants("Cast Iron", "Hardfacing", "Gouging") },
    ),

    // ---- MIG, TIG and flux-cored wires --------------------------------------
    entry(
        "MIG (GMAW) wires",
        "mig-tig-and-flux-cored-wires",
        "MS ER70S-6, SS 308L/309/316, Aluminum ER4043/ER5356",
        {
            featured: true,
            variants: variants(
                "MS ER70S-6",
                "SS 308L",
                "SS 309",
                "SS 316",
                "Aluminum ER4043",
                "Aluminum ER5356",
            ),
        },
    ),
    entry(
        "TIG (GTAW) rods",
        "mig-tig-and-flux-cored-wires",
        "MS ER70S-2, SS 308L/309/316, Copper & Aluminum",
        { variants: variants("MS ER70S-2", "SS 308L", "SS 309", "SS 316", "Copper", "Aluminum") },
    ),
    entry(
        "Flux-cored (FCAW) wires",
        "mig-tig-and-flux-cored-wires",
        "Carbon Steel, SS 309/316, Hardfacing FCAW",
        { variants: variants("Carbon Steel", "SS 309", "SS 316", "Hardfacing FCAW") },
    ),
    // TODO(confirm): placed with the wires because the catalogue sits it in the
    // electrodes, MIG, TIG and flux-cored section; the owner may prefer another category.
    entry(
        "Hardfacing & special alloys",
        "mig-tig-and-flux-cored-wires",
        "Heavy wear-resistant alloy wires & rods",
    ),

    // ---- Welding machines ---------------------------------------------------
    // TODO(confirm): the product text says 200A-500A, the summary table says 200A-630A.
    entry(
        "Arc welding machines",
        "welding-machines",
        "MMA / Stick inverters, heavy rectifier sets (200A–500A)",
        {
            featured: true,
            variants: variants("MMA / Stick inverters", "Heavy rectifier sets"),
            specifications: [{ label: "Range", value: "200A–500A" }],
        },
    ),
    entry(
        "MIG / MAG welding machines",
        "welding-machines",
        "Synergic & Pulse MIG machines with separate wire feeders",
        { variants: variants("Synergic MIG", "Pulse MIG") },
    ),
    entry(
        "TIG welding machines",
        "welding-machines",
        "High-frequency DC TIG & AC/DC Pulse TIG for SS/Alu",
        { variants: variants("High-frequency DC TIG", "AC/DC Pulse TIG") },
    ),
    // TODO(confirm): the first-page summary also lists plasma welders; the product text lists plasma cutting only.
    entry(
        "Special purpose welding machines",
        "welding-machines",
        "Submerged Arc (SAW), Stud, Spot & Seam Welding Machines",
        { variants: variants("Submerged Arc (SAW)", "Stud", "Spot", "Seam") },
    ),

    // ---- Welding automation and productivity --------------------------------
    entry(
        "Welding automation",
        "welding-automation-and-productivity-equipment",
        "Positioners, Rotators, Turning Rolls & Manipulators",
        { variants: variants("Positioners", "Rotators", "Turning Rolls", "Manipulators") },
    ),
    entry(
        "Productivity systems",
        "welding-automation-and-productivity-equipment",
        "Column & Boom setups, semi-automatic welding rigs",
        { variants: variants("Column & Boom setups", "Semi-automatic welding rigs") },
    ),

    // ---- Cutting equipment and gas systems ----------------------------------
    entry(
        "Cutting apparatus",
        "cutting-equipment-and-gas-systems",
        "Air Plasma Cutting (manual/CNC) & heavy gas cutting torches",
        { variants: variants("Air Plasma Cutting (manual/CNC)", "Heavy gas cutting torches") },
    ),
    entry(
        "Gas flow systems",
        "cutting-equipment-and-gas-systems",
        "Dual-stage Oxygen, Acetylene, CO2/Argon regulators & arrestors",
    ),

    // ---- Welding accessories ------------------------------------------------
    entry(
        "Torches & spares",
        "welding-accessories",
        "MIG/TIG torches, tips, nozzles, diffusers, gouging torches",
        { variants: variants("MIG/TIG torches", "Tips", "Nozzles", "Diffusers", "Gouging torches") },
    ),
    entry(
        "Cables & fittings",
        "welding-accessories",
        "Heavy copper welding cables, earth clamps, cable connectors",
        { variants: variants("Heavy copper welding cables", "Earth clamps", "Cable connectors") },
    ),

    // ---- Abrasives ----------------------------------------------------------
    entry(
        "Abrasives & prep",
        "abrasives-and-grinding-products",
        `Cutting wheels (4"-16"), grinding wheels, flap discs, wire brushes`,
        {
            variants: variants(
                `Cutting wheels (4"-16")`,
                "Grinding wheels",
                "Flap discs",
                "Wire brushes",
            ),
        },
    ),

    // ---- Personal protective equipment --------------------------------------
    entry(
        "Head & eye safety",
        "personal-protective-equipment-ppe",
        "Auto-darkening helmets, welding goggles, safety glasses",
        {
            featured: true,
            variants: variants("Auto-darkening helmets", "Welding goggles", "Safety glasses"),
        },
    ),
    entry(
        "Thermal body gear",
        "personal-protective-equipment-ppe",
        "Heavy split-leather gloves, welding sleeves & aprons",
        { variants: variants("Heavy split-leather gloves", "Welding sleeves", "Aprons") },
    ),
    entry(
        "Site safety",
        "personal-protective-equipment-ppe",
        "Industrial safety helmets, reflective jackets, full-body safety harnesses",
        {
            variants: variants(
                "Industrial safety helmets",
                "Reflective jackets",
                "Full-body safety harnesses",
            ),
        },
    ),

    // ---- Industrial pipes and tubes -----------------------------------------
    entry("MS & GI ERW pipes", "industrial-pipes-and-tubes", "MS & GI ERW (Class A/B/C)", {
        featured: true,
        variants: variants("MS ERW", "GI ERW"),
        specifications: [
            { label: "Class", value: "A/B/C" },
            { label: "Brands", value: pipeBrands },
        ],
    }),
    entry(
        "C.S seamless pipes",
        "industrial-pipes-and-tubes",
        "Heavy duty for high-pressure lines",
    ),
    entry(
        "Stainless steel pipes & tubes",
        "industrial-pipes-and-tubes",
        "SS 304, 304L, 316, 316L Pipes & Tubes",
        { variants: variants("SS 304", "SS 304L", "SS 316", "SS 316L") },
    ),
    entry(
        "Polymer pipes",
        "industrial-pipes-and-tubes",
        "Industrial PP, PVC, HDPE & PPRC pipelines",
        { variants: variants("PP", "PVC", "HDPE", "PPRC") },
    ),

    // ---- Pipe fittings and flanges ------------------------------------------
    entry(
        "Buttweld fittings",
        "pipe-fittings-and-flanges",
        "45°/90° Elbows, Equal/Unequal Tees, Reducers",
        {
            variants: variants("45° Elbows", "90° Elbows", "Equal Tees", "Unequal Tees", "Reducers"),
        },
    ),
    entry(
        "Forged & screwed fittings",
        "pipe-fittings-and-flanges",
        "Couplings, Pipe Nipples, Sockets, Longbends",
        { variants: variants("Couplings", "Pipe Nipples", "Sockets", "Longbends") },
    ),
    entry(
        "Stubends",
        "pipe-fittings-and-flanges",
        "Long & Short Stubends for HDPE/PP flanged joints",
        { variants: variants("Long Stubends", "Short Stubends") },
    ),
    entry(
        "Flanges",
        "pipe-fittings-and-flanges",
        "Open, Blind, Slip-On, Weld-Neck (Class 150#, 300#, 600#)",
        {
            variants: variants("Open", "Blind", "Slip-On", "Weld-Neck"),
            specifications: [{ label: "Class", value: "150#, 300#, 600#" }],
        },
    ),

    // ---- Industrial valves and flow meters ----------------------------------
    entry(
        "Ball valves",
        "industrial-valves-and-flow-meters",
        "1-Piece, 2-Piece, 3-Piece in SS 304/316 & Forged Steel",
        {
            featured: true,
            variants: variants("1-Piece", "2-Piece", "3-Piece"),
            specifications: [{ label: "Material", value: "SS 304/316 & Forged Steel" }, valveBrand],
        },
    ),
    entry(
        "Gate & globe valves",
        "industrial-valves-and-flow-meters",
        "Cast Iron, Cast Steel & Forged Class ratings",
        {
            variants: variants("Gate valves", "Globe valves"),
            specifications: [valveBrand],
        },
    ),
    entry(
        "Butterfly valves",
        "industrial-valves-and-flow-meters",
        "Wafer type with gear box / lever / pneumatic operation",
        {
            variants: variants("Gear box", "Lever", "Pneumatic"),
            specifications: [valveBrand],
        },
    ),
    entry(
        "Non-return & check valves",
        "industrial-valves-and-flow-meters",
        "Dual plate & swing check non-return valves",
        {
            variants: variants("Dual plate", "Swing check"),
            specifications: [valveBrand],
        },
    ),
    // TODO(confirm): the catalogue describes these as "IBR Approved certified steam
    // process valves". The approval wording is left out until the owner confirms it.
    entry("Boiler line valves", "industrial-valves-and-flow-meters", "Steam process valves", {
        specifications: [valveBrand],
    }),
    entry(
        "Water flow meters",
        "industrial-valves-and-flow-meters",
        "Commercial Hot Water & Cold Water Meters",
        { variants: variants("Hot Water Meters", "Cold Water Meters") },
    ),

    // ---- Structural steel ---------------------------------------------------
    entry(
        "Structural profiles",
        "structural-steel",
        "Angles, Channels, Flat Bars, Hexagon, Round Bars",
        {
            variants: variants("Angles", "Channels", "Flat Bars", "Hexagon", "Round Bars"),
            specifications: [{ label: "Material", value: "Mild Steel (MS) / GI" }],
        },
    ),
    entry(
        "Beams & tubing",
        "structural-steel",
        "Standard I-Beams, Wide Flange Beams, Square/Rect Tubing",
        {
            variants: variants("Standard I-Beams", "Wide Flange Beams", "Square/Rect Tubing"),
            specifications: [{ label: "Material", value: "Mild Steel (MS) / GI" }],
        },
    ),
    entry(
        "Plates & sections",
        "structural-steel",
        "Sheets, Plates, Half Round, Chamfer Bars, Rebars",
        { variants: variants("Sheets", "Plates", "Half Round", "Chamfer Bars", "Rebars") },
    ),

    // ---- Fasteners and anchor hardware --------------------------------------
    entry(
        "High-tensile fasteners",
        "fasteners-and-anchor-hardware",
        "Hex Nut-Bolts, Studs, Washers (MS & SS)",
        {
            variants: variants("Hex Nut-Bolts", "Studs", "Washers"),
            specifications: [{ label: "Material", value: "MS & SS" }],
        },
    ),
    entry(
        "Anchor hardware",
        "fasteners-and-anchor-hardware",
        "Foundation Bolts, J & L Hooks, Tie Rods, Anchor Bolts",
        { variants: variants("Foundation Bolts", "J & L Hooks", "Tie Rods", "Anchor Bolts") },
    ),

    // ---- Hydraulic accessories and seals ------------------------------------
    entry(
        "Hydraulics & seals",
        "hydraulic-accessories-and-seals",
        "Wire braided hoses, PU fittings, gaskets & rubber spiders",
        {
            variants: variants("Wire braided hoses", "PU fittings", "Gaskets", "Rubber spiders"),
        },
    ),
];