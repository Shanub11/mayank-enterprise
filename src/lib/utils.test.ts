import { describe, expect, it } from "vitest";
import { business, formatPhoneNumber } from "../config/business";
import { telHref } from "./utils";

describe("telHref", () => {
  it("removes spaces from a display number", () => {
    expect(telHref("+91 9327319695")).toBe("tel:+919327319695");
    expect(telHref("+91 9106327592")).toBe("tel:+919106327592");
  });

  it("keeps a number with no spaces as it is", () => {
    expect(telHref("+919327319695")).toBe("tel:+919327319695");
  });

  it("works on every configured phone number", () => {
    for (const phone of business.phones) {
      const href = telHref(phone.number);
      expect(href.startsWith("tel:+91")).toBe(true);
      expect(href).not.toContain(" ");
    }
  });
});

describe("formatPhoneNumber", () => {
  it("formats Indian 12-digit numbers as +91 XXXXX XXXXX", () => {
    expect(formatPhoneNumber("+91 9327319695")).toBe("+91 93273 19695");
    expect(formatPhoneNumber("+91 9106327592")).toBe("+91 91063 27592");
    expect(formatPhoneNumber("919327319695")).toBe("+91 93273 19695");
  });
});
