import { getCategory } from "./catalogue";
import { isValidQuantity, MIN_QUANTITY } from "./quantity";
import type { EnquiryItem, EnquiryLineItem, Product } from "../types";

/** Practical limit across WhatsApp, Gmail compose and mailto clients. */
export const ENQUIRY_URL_MAX_LENGTH = 2000;

export type EnquiryChannel = "whatsapp" | "email";

const INTRO: Record<EnquiryChannel, string> = {
  whatsapp:
    "I visited your website and would like to enquire about the following products:",
  email: "I would like to enquire about the following products:",
};

const CLOSING: Record<EnquiryChannel, string> = {
  whatsapp: "Please share pricing, availability and further details.",
  email: "Please share the relevant pricing, availability and additional product information.",
};

/** One enquiry with no products listed. */
const GENERAL_INTRO: Record<EnquiryChannel, string> = {
  whatsapp: "I visited your website and would like to enquire about your products.",
  email: "I would like to enquire about your products.",
};

const GENERAL_CLOSING: Record<EnquiryChannel, string> = {
  whatsapp: "Please share more information.",
  email: "Please share the relevant pricing, availability and product information.",
};

export interface BuildEnquiryTextInput {
  items: readonly EnquiryLineItem[];
  channel: EnquiryChannel;
  customerMessage?: string;
}

function formatLineItem(item: EnquiryLineItem, index: number): string {
  const lines = [`${index + 1}. ${item.product.name}`];
  if (item.categoryName.trim()) lines.push(`   Category: ${item.categoryName}`);
  if (item.variantName?.trim()) lines.push(`   Variant: ${item.variantName}`);
  if (item.quantity !== undefined) lines.push(`   Quantity: ${item.quantity}`);
  return lines.join("\n");
}

/** The message for one enquiry with no products, for WhatsApp or email. */
export function buildGeneralEnquiryText(channel: EnquiryChannel): string {
  return ["Hello,", `${GENERAL_INTRO[channel]} ${GENERAL_CLOSING[channel]}`, "Thank you."].join(
    "\n\n",
  );
}

/**
 * The enquiry message for WhatsApp or email. Missing values leave their line out.
 * With no items the text never mentions "the following products".
 */
export function buildEnquiryText({
  items,
  channel,
  customerMessage,
}: BuildEnquiryTextInput): string {
  const trimmedMessage = customerMessage?.trim() ?? "";
  const hasItems = items.length > 0;
  if (!hasItems && !trimmedMessage) return buildGeneralEnquiryText(channel);

  const blocks: string[] = ["Hello,", hasItems ? INTRO[channel] : GENERAL_INTRO[channel]];
  if (hasItems) {
    blocks.push(items.map(formatLineItem).join("\n\n"));
  }
  if (trimmedMessage) blocks.push(`Additional message:\n${trimmedMessage}`);
  blocks.push(hasItems ? CLOSING[channel] : GENERAL_CLOSING[channel], "Thank you.");
  return blocks.join("\n\n");
}

/** The email subject line. */
export function buildEmailSubject(businessName: string): string {
  return `Product Enquiry — ${businessName}`;
}

/**
 * Replace lone UTF-16 surrogates with U+FFFD. encodeURIComponent throws on
 * them, so every text goes through this before encoding. No String.prototype
 * .toWellFormed, because older browsers do not have it.
 */
export function toWellFormedText(text: string): string {
  return text.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g, (match) =>
    match.length === 2 ? match : "\uFFFD",
  );
}

/** The digits of a usable WhatsApp number, or null when it is not 8..15 digits. */
function whatsAppDigits(number: string): string | null {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return digits;
}

/** A wa.me chat link with no text, or null when the number is not usable. */
export function buildWhatsAppChatUrl(number: string): string | null {
  const digits = whatsAppDigits(number);
  return digits ? `https://wa.me/${digits}` : null;
}

/** A wa.me link, or null when the number is outside 8..15 digits. */
export function buildWhatsAppUrl(number: string, text: string): string | null {
  const digits = whatsAppDigits(number);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(toWellFormedText(text))}`;
}

/** A Gmail compose link. Every parameter is encoded. */
export function buildGmailUrl(email: string, subject: string, body: string): string {
  const to = encodeURIComponent(email);
  const su = encodeURIComponent(toWellFormedText(subject));
  const encodedBody = encodeURIComponent(toWellFormedText(body));
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${encodedBody}`;
}

/** A mailto link, with spaces as %20 (not "+") and a literal "@" in the address. */
export function buildMailtoUrl(email: string, subject: string, body: string): string {
  const to = encodeURIComponent(email).replace(/%40/g, "@");
  const su = encodeURIComponent(toWellFormedText(subject));
  const encodedBody = encodeURIComponent(toWellFormedText(body));
  return `mailto:${to}?subject=${su}&body=${encodedBody}`;
}

/** A bare mailto link with no subject or body, for the contact details. */
export function buildMailtoHref(email: string): string {
  return `mailto:${encodeURIComponent(email).replace(/%40/g, "@")}`;
}

/** True when a client would probably cut the link. Callers offer "copy text" instead. */
export function isUrlTooLong(url: string): boolean {
  return url.length > ENQUIRY_URL_MAX_LENGTH;
}

export interface BuildEnquiryLinksInput {
  whatsappNumber: string;
  email: string;
  subject: string;
  /** Wording for the WhatsApp message. */
  whatsappText: string;
  /** Wording for the email and mailto draft. */
  emailText: string;
}

/** Every link an enquiry action needs, ready to use. */
export interface EnquiryLinks {
  whatsappUrl: string | null;
  gmailUrl: string;
  mailtoUrl: string;
  whatsappChatUrl: string | null;
  gmailBlankUrl: string;
  /** True when a full link is over ENQUIRY_URL_MAX_LENGTH. */
  tooLong: boolean;
}

/** Gmail compose with an address and subject only. */
export function buildGmailBlankUrl(email: string, subject: string): string {
  const to = encodeURIComponent(email);
  const su = encodeURIComponent(toWellFormedText(subject));
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}`;
}

/**
 * Build every enquiry link at once. It never throws: if encoding fails, the
 * result keeps the short links and reports tooLong so the UI offers a copy.
 */
export function buildEnquiryLinks({
  whatsappNumber,
  email,
  subject,
  whatsappText,
  emailText,
}: BuildEnquiryLinksInput): EnquiryLinks {
  const gmailBlankUrl = buildGmailBlankUrl(email, subject);
  const whatsappChatUrl = buildWhatsAppChatUrl(whatsappNumber);

  try {
    const whatsappUrl = buildWhatsAppUrl(whatsappNumber, whatsappText);
    const gmailUrl = buildGmailUrl(email, subject, emailText);
    const mailtoUrl = buildMailtoUrl(email, subject, emailText);
    const tooLong = [whatsappUrl, gmailUrl, mailtoUrl].some(
      (url) => url !== null && isUrlTooLong(url),
    );
    return { whatsappUrl, gmailUrl, mailtoUrl, whatsappChatUrl, gmailBlankUrl, tooLong };
  } catch {
    return {
      whatsappUrl: null,
      gmailUrl: gmailBlankUrl,
      mailtoUrl: buildMailtoUrl(email, subject, ""),
      whatsappChatUrl,
      gmailBlankUrl,
      tooLong: true,
    };
  }
}

/**
 * Join saved rows with catalogue data. Unknown products are dropped; an unknown
 * variant is dropped alone and the product stays. Quantity products get 1 when
 * the saved quantity is missing or invalid.
 */
export function resolveEnquiryItems(
  items: readonly EnquiryItem[],
  products: readonly Product[],
): EnquiryLineItem[] {
  const resolved: EnquiryLineItem[] = [];
  for (const item of items) {
    const product = products.find((candidate) => candidate.id === item.productId);
    if (!product) continue;
    const variant = item.variantId
      ? product.variants?.find((candidate) => candidate.id === item.variantId)
      : undefined;
    resolved.push({
      product,
      categoryName: getCategory(product.categoryId)?.name ?? "",
      ...(variant ? { variantName: variant.name } : {}),
      ...(product.quantityEnabled
        ? { quantity: isValidQuantity(item.quantity) ? item.quantity : MIN_QUANTITY }
        : {}),
    });
  }
  return resolved;
}

export interface SingleProductEnquiryTexts {
  subject: string;
  whatsappText: string;
  emailText: string;
}

/** Both message texts for one product, using the same builders as the list. */
export function buildSingleProductEnquiry({
  item,
  businessName,
  customerMessage,
}: {
  item: EnquiryLineItem;
  businessName: string;
  customerMessage?: string;
}): SingleProductEnquiryTexts {
  return {
    subject: buildEmailSubject(businessName),
    whatsappText: buildEnquiryText({
      items: [item],
      channel: "whatsapp",
      customerMessage,
    }),
    emailText: buildEnquiryText({
      items: [item],
      channel: "email",
      customerMessage,
    }),
  };
}
