import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { site } from "../../config/site";
import { WhyChooseUs } from "./WhyChooseUs";

const html = renderToStaticMarkup(createElement(WhyChooseUs));

describe("WhyChooseUs", () => {
  it("keeps the heading, paragraph and four stated strengths", () => {
    expect(html).toContain('id="why-choose-us"');
    expect(html).toContain('id="why-heading"');
    expect(html).toContain("Why choose us");
    expect(html).toContain("We supply industrial hardware and piping");
    expect(html).toContain("plants, workshops and project sites.");
    for (const strength of site.strengths) {
      expect(html).toContain(strength.title);
      expect(html).toContain(strength.detail);
    }
  });

  it("has no icon tiles or card boxes and no orange bar", () => {
    expect(html).not.toContain("<svg");
    expect(html).not.toContain("rounded-plate");
    expect(html).not.toContain("bg-rust");
    expect(html).not.toContain("text-rust");
    expect(html).not.toContain("border-line bg-surface");
  });

  it("uses the graded photo under an ink overlay with a 2px rule", () => {
    expect(html).toContain("photo-grade");
    expect(html).toContain("bg-ink/65");
    expect(html).toContain("h-[2px]");
    expect(html).toContain("bg-ink md:bg-surface");
  });
});
