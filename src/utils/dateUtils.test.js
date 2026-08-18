import { describe, expect, it } from "vitest";
import { labelMonth, monthKeyFromDate, prettyDate } from "./dateUtils";

describe("date utilities", () => {
  it("extracts a YYYY-MM month key from a transaction date", () => {
    expect(monthKeyFromDate("2026-08-11")).toBe("2026-08");
  });

  it("builds a readable month label", () => {
    expect(labelMonth("2026-08")).toBe("August 2026");
  });

  it("formats a transaction date for the interface", () => {
    expect(prettyDate("2026-08-11")).toBe("Aug 11, 2026");
  });
});
