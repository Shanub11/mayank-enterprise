import { describe, expect, it } from "vitest";
import {
  ENQUIRY_URL_MAX_LENGTH,
  buildEmailSubject,
  buildEnquiryLinks,
  toWellFormedText,
  buildEnquiryText,
  buildGeneralEnquiryText,
  buildGmailUrl,
  buildMailtoUrl,
  buildSingleProductEnquiry,
  buildWhatsAppUrl,
  isUrlTooLong,
  resolveEnquiryItems,
} from "./enquiry";
import type { EnquiryLineItem } from "../types";
import {
  fixtureProducts,
  plainProduct,
  quantityProduct,
  specialProduct,
  variantProduct,
} from "../test/fixtures";

const businessName = "Mayank Enterprise";

const plainItem: EnquiryLineItem = {
  product: plainProduct,
  categoryName: "Fasteners and Anchor Hardware",
};

const variantItem: EnquiryLineItem = {
  product: variantProduct,
  categoryName: "Structural Steel",
  variantName: "12 mm",
  quantity: 3,
};

describe("buildEnquiryText", () => {
  it("writes the WhatsApp message for two items", () => {
    expect(
      buildEnquiryText({
        items: [plainItem, variantItem],
        channel: "whatsapp",
      }),
    ).toBe(
      [
        "Hello,",
        "",
        "I visited your website and would like to enquire about the following products:",
        "",
        "1. Hex bolts, M12",
        "   Category: Fasteners and Anchor Hardware",
        "",
        "2. Anchor plates",
        "   Category: Structural Steel",
        "   Variant: 12 mm",
        "   Quantity: 3",
        "",
        "Please share pricing, availability and further details.",
        "",
        "Thank you.",
      ].join("\n"),
    );
  });

  it("writes the email message for two items", () => {
    expect(
      buildEnquiryText({
        items: [plainItem, variantItem],
        channel: "email",
      }),
    ).toContain(
      [
        "Hello,",
        "",
        "I would like to enquire about the following products:",
      ].join("\n"),
    );
    expect(
      buildEnquiryText({ items: [plainItem], channel: "email" }),
    ).toContain(
      "Please share the relevant pricing, availability and additional product information.",
    );
  });

  it("leaves out variant and quantity lines when the values are missing", () => {
    const text = buildEnquiryText({ items: [plainItem], channel: "email" });
    expect(text).not.toContain("Variant:");
    expect(text).not.toContain("Quantity:");
    expect(text).not.toContain("undefined");
  });

  it("adds a trimmed customer message when there is one", () => {
    const text = buildEnquiryText({
      items: [plainItem],
      channel: "whatsapp",
      customerMessage: "  Need it before Friday.  ",
    });
    expect(text).toContain(
      "Additional message:\nNeed it before Friday.\n\nPlease share pricing, availability and further details.\n\nThank you.",
    );
    expect(text).toContain("1. Hex bolts, M12");
  });

  it("keeps the closing line in both channels when there is a message", () => {
    const message = "Need it before Friday.";
    expect(
      buildEnquiryText({ items: [plainItem], channel: "whatsapp", customerMessage: message }),
    ).toContain(
      "Additional message:\nNeed it before Friday.\n\nPlease share pricing, availability and further details.\n\nThank you.",
    );
    expect(
      buildEnquiryText({ items: [plainItem], channel: "email", customerMessage: message }),
    ).toContain(
      "Additional message:\nNeed it before Friday.\n\nPlease share the relevant pricing, availability and additional product information.\n\nThank you.",
    );
  });

  it("writes the general text when there are no items", () => {
    expect(buildEnquiryText({ items: [], channel: "whatsapp" })).toBe(
      buildGeneralEnquiryText("whatsapp"),
    );
    expect(buildEnquiryText({ items: [], channel: "email" })).toBe(
      buildGeneralEnquiryText("email"),
    );
  });

  it("never mentions the following products without a list", () => {
    for (const channel of ["whatsapp", "email"] as const) {
      expect(buildEnquiryText({ items: [], channel })).not.toContain("following products");
      expect(
        buildEnquiryText({ items: [], channel, customerMessage: "Need 10 boxes." }),
      ).not.toContain("following products");
    }
  });

  it("keeps a customer message without items", () => {
    const text = buildEnquiryText({
      items: [],
      channel: "whatsapp",
      customerMessage: "Need 10 boxes.",
    });
    expect(text).toBe(
      [
        "Hello,",
        "",
        "I visited your website and would like to enquire about your products.",
        "",
        "Additional message:\nNeed 10 boxes.",
        "",
        "Please share more information.",
        "",
        "Thank you.",
      ].join("\n"),
    );
  });

  it("treats a whitespace-only message as empty", () => {
    const text = buildEnquiryText({
      items: [plainItem],
      channel: "whatsapp",
      customerMessage: "   \n  ",
    });
    expect(text).toContain("Please share pricing, availability and further details.");
    expect(text).not.toContain("Additional message:");
  });
});

describe("buildGeneralEnquiryText", () => {
  it("writes the WhatsApp general message", () => {
    expect(buildGeneralEnquiryText("whatsapp")).toBe(
      [
        "Hello,",
        "",
        "I visited your website and would like to enquire about your products. Please share more information.",
        "",
        "Thank you.",
      ].join("\n"),
    );
  });

  it("writes the email general message", () => {
    expect(buildGeneralEnquiryText("email")).toBe(
      [
        "Hello,",
        "",
        "I would like to enquire about your products. Please share the relevant pricing, availability and product information.",
        "",
        "Thank you.",
      ].join("\n"),
    );
  });
});

describe("buildEmailSubject", () => {
  it("names the business", () => {
    expect(buildEmailSubject(businessName)).toBe("Product Enquiry — Mayank Enterprise");
  });
});

describe("buildWhatsAppUrl", () => {
  it("keeps digits only from a formatted number", () => {
    expect(buildWhatsAppUrl("+91 93273-19695", "Hello")).toBe(
      "https://wa.me/919327319695?text=Hello",
    );
  });

  it("strips brackets and spaces", () => {
    expect(buildWhatsAppUrl("(+91) 93273 19695", "Hi")).toBe(
      "https://wa.me/919327319695?text=Hi",
    );
  });

  it("returns null for an empty or too-short number", () => {
    expect(buildWhatsAppUrl("", "Hello")).toBeNull();
    expect(buildWhatsAppUrl("   ", "Hello")).toBeNull();
    expect(buildWhatsAppUrl("1234567", "Hello")).toBeNull();
  });

  it("accepts 15 digits and rejects 16", () => {
    expect(buildWhatsAppUrl("123456789012345", "Hi")).toBe(
      "https://wa.me/123456789012345?text=Hi",
    );
    expect(buildWhatsAppUrl("1234567890123456", "Hi")).toBeNull();
  });

  it("survives an encode and decode round trip", () => {
    const customerMessage =
      "Line one & more # % + \" ' — ₹\nLine two ? 100% / ok = yes";
    const text = buildEnquiryText({
      items: [
        { product: specialProduct, categoryName: "Industrial Valves and Flow Meters" },
      ],
      channel: "whatsapp",
      customerMessage,
    });
    const url = buildWhatsAppUrl("+91 93273-19695", text);
    expect(url).not.toBeNull();
    const decoded = new URL(url as string).searchParams.get("text");
    expect(decoded).toBe(text);
    expect(decoded).toContain(customerMessage);
    expect(decoded).toContain('Gauge 1/4" & pipe #3 — "steel" 50% + 2 ? ₹');
  });
});

describe("email and mailto URLs", () => {
  const text = 'Quote & delivery #1 — "₹ 100%"\nSecond line';
  const subject = buildEmailSubject(businessName);

  it("builds a Gmail compose link", () => {
    const url = buildGmailUrl("mayankenterprisesvapi@gmail.com", subject, text);
    expect(url.startsWith("https://mail.google.com/mail/?view=cm&fs=1&to=")).toBe(true);
    expect(url).toContain("&su=");
    expect(url).toContain("&body=");
    const parsed = new URL(url);
    expect(url).toContain("to=mayankenterprisesvapi%40gmail.com");
    expect(parsed.searchParams.get("to")).toBe("mayankenterprisesvapi@gmail.com");
    expect(parsed.searchParams.get("su")).toBe(subject);
    expect(parsed.searchParams.get("body")).toBe(text);
  });

  it("builds a mailto link with %20 for spaces", () => {
    const url = buildMailtoUrl("mayankenterprisesvapi@gmail.com", subject, text);
    expect(url.startsWith("mailto:")).toBe(true);
    expect(url).toContain("mailto:mayankenterprisesvapi@gmail.com?");
    expect(url).toContain("@");
    expect(url).not.toContain("%40");
    expect(url).not.toContain("+");
    expect(url).toContain("%20");
    const withoutScheme = url.slice("mailto:".length);
    const [to, rest] = withoutScheme.split("?", 2);
    const params = new URLSearchParams(rest);
    expect(decodeURIComponent(to)).toBe("mayankenterprisesvapi@gmail.com");
    expect(params.get("subject")).toBe(subject);
    expect(params.get("body")).toBe(text);
  });
});

describe("isUrlTooLong", () => {
  it("uses the exported limit", () => {
    expect(ENQUIRY_URL_MAX_LENGTH).toBe(2000);
    expect(isUrlTooLong("a".repeat(ENQUIRY_URL_MAX_LENGTH))).toBe(false);
    expect(isUrlTooLong("a".repeat(ENQUIRY_URL_MAX_LENGTH + 1))).toBe(true);
  });

  it("flags a real long enquiry link", () => {
    const longItem: EnquiryLineItem = {
      ...plainItem,
      product: { ...plainProduct, name: "Bolts ".repeat(300) },
    };
    const text = buildEnquiryText({ items: [longItem], channel: "whatsapp" });
    const url = buildWhatsAppUrl("+91 93273-19695", text);
    expect(url).not.toBeNull();
    expect(isUrlTooLong(url as string)).toBe(true);
  });
});

describe("toWellFormedText", () => {
  it("keeps a valid emoji pair", () => {
    expect(toWellFormedText("grinder 😀 ok")).toBe("grinder 😀 ok");
  });

  it("replaces a lone high and a lone low surrogate", () => {
    expect(toWellFormedText("a\uD83Db")).toBe("a\uFFFDb");
    expect(toWellFormedText("a\uDE00b")).toBe("a\uFFFDb");
    // The first high surrogate has no pair, the second one opens U+10000.
    expect(toWellFormedText("\uD800\uD800\uDC00")).toBe("\uFFFD\uD800\uDC00");
  });
});

describe("buildEnquiryLinks", () => {
  const input = {
    whatsappNumber: "+91 93273 19695",
    email: "mayankenterprisesvapi@gmail.com",
    subject: "Product Enquiry — Mayank Enterprise",
    whatsappText: "Hello from WhatsApp,\n\n1. Hex bolts, M12\n\nThank you.",
    emailText: "Hello from email,\n\n1. Hex bolts, M12\n\nThank you.",
  };

  it("builds every link for normal text", () => {
    const links = buildEnquiryLinks(input);
    expect(links.whatsappUrl).toBe(
      `https://wa.me/919327319695?text=${encodeURIComponent(input.whatsappText)}`,
    );
    expect(links.whatsappChatUrl).toBe("https://wa.me/919327319695");
    expect(links.whatsappChatUrl).not.toContain("?text=");
    expect(links.gmailUrl).toContain("&body=" + encodeURIComponent(input.emailText));
    expect(links.mailtoUrl.startsWith("mailto:mayankenterprisesvapi@gmail.com?")).toBe(true);
    expect(links.gmailBlankUrl).toBe(
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
        encodeURIComponent(input.email) +
        "&su=" +
        encodeURIComponent(input.subject),
    );
    expect(links.gmailBlankUrl).not.toContain("&body=");
    expect(links.tooLong).toBe(false);
  });

  it("keeps each channel's wording in its own link", () => {
    const links = buildEnquiryLinks(input);
    expect(new URL(links.whatsappUrl as string).searchParams.get("text")).toBe(
      input.whatsappText,
    );
    expect(new URL(links.gmailUrl).searchParams.get("body")).toBe(input.emailText);
  });

  it("reports a long enquiry from either text and still builds the links", () => {
    expect(buildEnquiryLinks({ ...input, emailText: "Bolts \n".repeat(400) }).tooLong).toBe(true);
    expect(buildEnquiryLinks({ ...input, whatsappText: "Bolts \n".repeat(400) }).tooLong).toBe(
      true,
    );
    expect(buildEnquiryLinks(input).gmailBlankUrl).not.toContain("&body=");
  });

  it("never throws on a lone surrogate and keeps the blank links", () => {
    const links = buildEnquiryLinks({
      ...input,
      whatsappText: "Pipe \uD83D fitting",
      emailText: "Pipe \uD83D fitting",
    });
    expect(links.whatsappUrl).toContain(encodeURIComponent("Pipe \uFFFD fitting"));
    expect(new URL(links.gmailUrl).searchParams.get("body")).toBe("Pipe \uFFFD fitting");
  });

  it("encodes an emoji in the text", () => {
    const text = "Grinder 😀 please";
    const links = buildEnquiryLinks({ ...input, whatsappText: text, emailText: text });
    expect(new URL(links.gmailUrl).searchParams.get("body")).toBe(text);
    const decoded = new URL(links.whatsappUrl as string).searchParams.get("text");
    expect(decoded).toBe(text);
  });

  it("leaves the WhatsApp links null without a usable number", () => {
    const links = buildEnquiryLinks({ ...input, whatsappNumber: "" });
    expect(links.whatsappUrl).toBeNull();
    expect(links.whatsappChatUrl).toBeNull();
    expect(links.gmailUrl).toContain("&body=");
    expect(links.tooLong).toBe(false);
  });
});

describe("resolveEnquiryItems", () => {
  it("joins saved rows with category and variant names", () => {
    const items = resolveEnquiryItems(
      [{ productId: "anchor-plates", variantId: "size-16", quantity: 5 }, { productId: "hex-bolts-m12" }],
      fixtureProducts,
    );
    expect(items).toHaveLength(2);
    expect(items[0].categoryName).toBe("Structural Steel");
    expect(items[0].variantName).toBe("16 mm");
    expect(items[0].quantity).toBe(5);
    expect(items[1].categoryName).toBe("Fasteners and Anchor Hardware");
    expect(items[1].variantName).toBeUndefined();
  });

  it("drops an unknown product but keeps a product with an unknown variant", () => {
    expect(
      resolveEnquiryItems(
        [
          { productId: "gone" },
          { productId: "anchor-plates", variantId: "size-99" },
          { productId: "hex-bolts-m12" },
        ],
        fixtureProducts,
      ),
    ).toEqual([
      { product: variantProduct, categoryName: "Structural Steel", quantity: 1 },
      { product: plainProduct, categoryName: "Fasteners and Anchor Hardware" },
    ]);
  });

  it("sets quantity 1 when a saved quantity is missing or invalid", () => {
    expect(
      resolveEnquiryItems(
        [{ productId: "grinding-discs" }, { productId: "anchor-plates", quantity: 0 }],
        fixtureProducts,
      ),
    ).toEqual([
      { product: quantityProduct, categoryName: "Abrasives and Grinding Products", quantity: 1 },
      { product: variantProduct, categoryName: "Structural Steel", quantity: 1 },
    ]);
  });

  it("drops a quantity from a product that takes none", () => {
    expect(
      resolveEnquiryItems([{ productId: "hex-bolts-m12", quantity: 4 }], fixtureProducts),
    ).toEqual([{ product: plainProduct, categoryName: "Fasteners and Anchor Hardware" }]);
  });
});

describe("buildSingleProductEnquiry", () => {
  it("reuses the message builders for one product", () => {
    const texts = buildSingleProductEnquiry({
      item: { product: quantityProduct, categoryName: "Abrasives and Grinding Products" },
      businessName,
    });
    expect(texts.subject).toBe("Product Enquiry — Mayank Enterprise");
    expect(texts.whatsappText).toContain("1. Grinding discs, 100 mm");
    expect(texts.whatsappText).toContain("Please share pricing, availability and further details.");
    expect(texts.emailText).toContain(
      "Please share the relevant pricing, availability and additional product information.",
    );
  });
});

