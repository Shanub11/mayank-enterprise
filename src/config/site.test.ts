import { describe, expect, it } from "vitest";
import { brandGroups, site } from "./site";

describe("brandGroups", () => {
  it("lists the brand names with the exact spelling and punctuation", () => {
    expect(brandGroups).toEqual([
      {
        label: "Pipes",
        names: ["Tata Pipes", "Jindal Pipes Ltd.", "Surya Pipes", "M.S.L Industries", "Asian Pipes"],
      },
      {
        label: "Valves",
        names: ["Zoloto Valves Ltd."],
        note: "stockist",
      },
    ]);
  });
});

describe("site strengths", () => {
  it("lists the four strengths with their details in order", () => {
    expect(site.strengths).toEqual([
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
    ]);
  });
});

describe("industriesServed", () => {
  it("lists the industries and their supplies in order", () => {
    expect(site.industriesServed).toEqual([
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
      {
        name: "Textiles and dyeing units",
        supplies: "Hot water, effluent and high-temperature piping",
      },
      { name: "EPC contractors", supplies: "Turnkey pipelines and heavy structural framing" },
      { name: "Infrastructure projects", supplies: "Site welding, gas cutting and fall protection" },
    ]);
  });
});
