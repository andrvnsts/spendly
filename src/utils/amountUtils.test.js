import { describe, expect, it } from "vitest";
import {
  amountFormatError,
  formatAmountInput,
  normalizeAmountNumber,
} from "./amountUtils";

describe("amount utilities", () => {
  it("accepts a dot as the decimal separator", () => {
    expect(normalizeAmountNumber("555.55")).toBe(555.55);
  });

  it("accepts a comma as the decimal separator", () => {
    expect(normalizeAmountNumber("555,55")).toBe(555.55);
  });

  it("accepts English thousands and decimal formatting", () => {
    expect(normalizeAmountNumber("12,345.67")).toBe(12345.67);
  });

  it("accepts European thousands and decimal formatting", () => {
    expect(normalizeAmountNumber("12.345,67")).toBe(12345.67);
  });

  it("accepts spaces between thousands", () => {
    expect(normalizeAmountNumber("12 345,67")).toBe(12345.67);
  });

  it("keeps comma-decimal input familiar after formatting", () => {
    expect(formatAmountInput("1234,5")).toBe("1.234,50");
  });

  it("formats dot-decimal input with English separators", () => {
    expect(formatAmountInput("1234.5")).toBe("1,234.50");
  });

  it("rejects letters and currency symbols in the amount field", () => {
    expect(amountFormatError("$12")).toMatch(/numbers only/i);
  });

  it("accepts comma-decimal values during final validation", () => {
    expect(amountFormatError("555,55", { final: true })).toBe("");
  });

  it("accepts large values within the supported personal-finance range", () => {
    expect(normalizeAmountNumber("999,999,999,999.99")).toBe(999999999999.99);
    expect(amountFormatError("999,999,999,999.99", { final: true })).toBe("");
  });

  it("rejects values above the supported amount limit", () => {
    expect(amountFormatError("1,000,000,000,000.00", { final: true })).toMatch(
      /maximum supported amount/i,
    );
  });

  it("rejects malformed separator combinations", () => {
    expect(amountFormatError("1,23,4", { final: true })).toMatch(
      /valid amount/i,
    );
  });
});
