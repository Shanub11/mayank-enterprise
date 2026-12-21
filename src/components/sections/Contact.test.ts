import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { business, formatPhoneNumber } from "../../config/business";
import { buildGeneralEnquiryText, buildWhatsAppUrl } from "../../lib/enquiry";
import { telHref } from "../../lib/utils";
import { Contact } from "./Contact";

describe("Contact", () => {
  const html = renderToStaticMarkup(createElement(Contact));

  it("renders the rounded dark card on paper with one h2, the eyebrow and the business type", () => {
    expect(html).toMatch(
      /<section id="contact" aria-labelledby="contact-heading" class="[^"]*bg-paper/,
    );
    expect(html).not.toContain("border-b-2 border-accent");
    expect(html).toContain("rounded-card bg-contact-frame p-4 shadow-card sm:p-5 lg:bg-contact-panel");
    expect(html).toContain("on-ink-surface rounded-panel bg-contact-panel p-5");
    expect(html.match(/<h2/g)).toHaveLength(1);
    expect(html).toContain('id="contact-heading"');
    expect(html).toMatch(/>Mayank Enterprise</);
    expect(html).toMatch(/class="[^"]*text-accent-light[^"]*"[^>]*>Get in touch</);
    expect(html).toContain(business.businessType);
  });

  it("keeps the existing business details with tel and mailto links", () => {
    expect(html).toContain("<address");
    for (const line of business.addressLines) {
      expect(html).toContain(line);
    }
    for (const phone of business.phones) {
      const formatted = formatPhoneNumber(phone.number);
      expect(html).toContain(`href="${telHref(phone.number)}"`);
      expect(html).toContain(formatted);
      expect(html).toContain(phone.label);
    }
    expect(html).toContain(`href="mailto:${business.email}"`);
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
    expect(html).toContain("<svg");
  });

  it("renders the enquiry form card with labelled fields and the accent submit button", () => {
    expect(html).toContain("rounded-panel bg-surface p-5 text-ink sm:p-6");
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
    expect(html).toMatch(/<textarea[^>]*rows="5"/);
    expect(html).toMatch(/<button[^>]*type="submit"[^>]*class="[^"]*bg-accent[^"]*w-full/);
    expect(html).toMatch(/>Prepare enquiry</);
    expect(html).toContain("WhatsApp or your email opens with your message ready.");
  });
});
