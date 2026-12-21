import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { site } from "../../config/site";
import { WhyChooseUs } from "./WhyChooseUs";

const html = renderToStaticMarkup(createElement(WhyChooseUs));

describe("WhyChooseUs", () => {
  it("keeps the heading, paragraph and four stated strengths with their details", () => {
    expect(html).toContain('id="why-choose-us"');
    expect(html).toContain('id="why-heading"');
    expect(html).toContain("Why choose us");
    expect(html).toContain("We supply industrial hardware and piping");
    expect(html).toContain("plants, workshops and project sites.");
    expect(html.match(/<h3/g)).toHaveLength(4);
    for (const strength of site.strengths) {
      expect(html).toContain(strength.title);
      expect(html).toContain(strength.detail);
    }
    expect(html).not.toContain("GIDC Vapi");
    expect(html).not.toContain("B2B Dispatch");
  });

  it("renders the steel commitment panel with the photo at 40% and an accent bar", () => {
    expect(html).toContain("rounded-card bg-ink");
    expect(html).toContain("lg:min-h-[420px]");
    expect(html).toContain('src="/images/images.jpg"');
    expect(html).toContain('alt=""');
    expect(html).toContain("hidden size-full object-cover opacity-40 md:block");
    expect(html).toContain("Our commitment");
    expect(html).toContain("h-1 w-12 bg-accent");
    expect(html).not.toContain("gradient");
  });

  it("renders four strength cards with accent icon tiles and equal-height white cards", () => {
    expect(html.match(/<svg/g)).toHaveLength(4);
    expect(html).toContain("lucide-shield-check");
    expect(html).toContain("lucide-badge-indian-rupee");
    expect(html).toContain("lucide-factory");
    expect(html).toContain("lucide-truck");
    expect(html.match(/rounded-card border border-line bg-surface p-7/g)).toHaveLength(4);
    expect(html.match(/rounded-panel border border-accent-border bg-accent-tint/g)).toHaveLength(4);
    expect(html).toContain("hover:bg-surface");
  });
});
