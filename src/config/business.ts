/**
 * Business facts for Mayank Enterprise.
 * Every value here is copied from docs/PROJECT_BRIEF.md section 1.
 * Do not add facts that the owner has not supplied.
 */

export interface Phone {
  label: string;
  number: string;
}

export interface Business {
  name: string;
  tagline: string;
  proprietor: string;
  businessType: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  addressLines: readonly string[];
  gstin: string;
  email: string;
  phones: readonly Phone[];
  /** Digits only, with country code, no "+". */
  whatsappNumber: string;
  /** Production domain, for canonical and sitemap. Empty until confirmed. */
  siteUrl: string;
}

export const business: Business = {
  name: "Mayank Enterprise",
  tagline: "Piping, valves, welding supplies and safety equipment. Vapi, Gujarat.",
  proprietor: "Mayank Pandey",
  businessType: "Industrial Trader and Distributor",
  address: {
    streetAddress: "DN Complex, Shop No. 1, J Type, Near Mother Teresa High School, GIDC",
    addressLocality: "Vapi",
    addressRegion: "Gujarat",
    postalCode: "396191",
    addressCountry: "IN",
  },
  addressLines: [
    "DN Complex, Shop No. 1, J Type",
    "Near Mother Teresa High School",
    "GIDC, Vapi – 396191",
    "Gujarat, India",
  ],
  gstin: "24GQIPP2254K1ZI",
  email: "mayankenterprisesvapi@gmail.com",
  phones: [
    { label: "Mobile 1", number: "+91 9327319695" },
    { label: "Mobile 2", number: "+91 9106327592" },
  ],
  whatsappNumber: "919327319695",
  // TODO(confirm): production domain; set this before launch.
  siteUrl: "",
};

/** Format an Indian phone number for display as "+91 XXXXX XXXXX". */
export function formatPhoneNumber(number: string): string {
  const digits = number.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return number;
}
