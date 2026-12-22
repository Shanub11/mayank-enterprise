import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { Contact } from "./Contact";

describe("Contact", () => {
  const html = renderToStaticMarkup(createElement(Contact));

  it("renders one bordered card with a steel 6-column info panel and a white 6-column form panel", () => {
    expect(html).toMatch(
      /<section id="contact" aria-labelledby="contact-heading" class="[^"]*bg-paper/,
    );
    expect(html).toContain(
      "grid grid-cols-1 overflow-hidden rounded-card border border-line bg-surface shadow-sm lg:grid-cols-12",
    );
    expect(html).toContain("bg-ink p-10 text-on-ink lg:col-span-6 lg:px-12 lg:py-8");
    expect(html).toContain("bg-surface p-10 text-ink lg:col-span-6 lg:px-12 lg:py-8");
    expect(html.match(/<h2/g)).toHaveLength(1);
    expect(html).toContain('id="contact-heading"');
    expect(html).toMatch(/>Mayank Enterprise</);
    expect(html).toMatch(/class="[^"]*text-accent-light[^"]*"[^>]*>Get in touch</);
  });

  it("keeps the existing business details with 40px icon tiles and tel and mailto links", () => {
    expect(html).toContain("<address");
    expect(html.match(/size-10 shrink-0 items-center justify-center rounded-panel bg-surface\/10/g)).toHaveLength(4);
    for (const line of business.addressLines) {
      expect(html).toContain(line);
    }
    for (const phone of business.phones) {
      const formatted = formatPhoneNumber(phone.number);
      expect(html).toContain(`href="${telHref(phone.number)}"`);
      expect(html).toContain(formatted);
    }
    expect(html).toContain(`href="mailto:${business.email}"`);
    expect(html).toContain("wrap-anywhere");
    expect(html).toContain(business.gstin);
    expect(html).toContain("GSTIN");
    expect(html).toContain("Mobile");
    expect(html).toContain("Address");
    expect(html).toContain("Email");
  });

  it("keeps the WhatsApp action in a new tab without an opener", () => {
    const expectedUrl = buildWhatsAppUrl(
      business.whatsappNumber,
      buildGeneralEnquiryText("whatsapp"),
    );
    expect(expectedUrl).toBeTruthy();
    expect(html).toContain(`href="${expectedUrl}"`);
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toMatch(/>Enquire on WhatsApp</);
    expect(html).toMatch(/class="[^"]*rounded-field[^"]*bg-accent[^"]*w-full lg:w-auto[^"]*"/);
    expect(html).toContain("lucide-message-circle");
  });

  it("renders the enquiry form with labelled fields, subtext and the accent submit button", () => {
    expect(html).toContain("rounded-card border border-line bg-surface shadow-sm");
    expect(html).toMatch(/<h3[^>]*>Send an enquiry<\/h3>/);
    expect(html).toMatch(/>Name</);
    expect(html).toMatch(/>Phone or email</);
    expect(html).toMatch(/>Message</);
    expect(html).toMatch(/placeholder="Enter your full name"/);
    expect(html).toMatch(/placeholder="Enter phone or email"/);
    expect(html).toMatch(
      /placeholder="Describe your requirements, specifications, and quantity"/,
    );
    expect(html.match(/<input/g)).toHaveLength(2);
    expect(html).toMatch(/<textarea[^>]*rows="4"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*class="[^"]*bg-accent[^"]*w-full/);
    expect(html).toMatch(/>Prepare enquiry</);
    expect(html).toContain("WhatsApp or your email opens with your message ready.");
    expect(html).toContain("rounded-panel border border-control-border bg-paper");
    expect(html).toContain("focus-visible:border-accent");
  });
});
