import { describe, expect, it } from "vitest";
import {
  convertCurrency,
  currencyMeta,
  formatAmount,
  moneyText,
} from "./currencyUtils";

const fx = {
  rates: {
    BYN: 1,
    USD: 2.5,
    EUR: 3.0,
    RUB: 0.03,
  },
};

describe("currency utilities", () => {
  it("formats amounts with thousands separators and two decimals", () => {
    expect(formatAmount(12345.6)).toBe("12,345.60");
  });

  it("keeps USD as a prefix currency", () => {
    expect(moneyText(1250, "USD")).toBe("$1,250.00");
  });

  it("uses Br after the amount for BYN", () => {
    expect(currencyMeta("BYN")).toMatchObject({
      symbol: "Br",
      placement: "suffix",
    });
    expect(moneyText(1250, "BYN")).toBe("1,250.00 Br");
  });

  it("keeps the minus sign when formatting negative money", () => {
    expect(moneyText(-42.5, "EUR")).toBe("−€42.50");
  });

  it("converts through BYN rates", () => {
    expect(convertCurrency(100, "USD", "EUR", fx)).toBeCloseTo(83.3333, 4);
  });

  it("does not change an amount when source and target currencies match", () => {
    expect(convertCurrency(99.9, "RUB", "RUB", fx)).toBe(99.9);
  });
});
