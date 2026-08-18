import { describe, expect, it } from "vitest";
import { calculateBudgetStatus, formatBudgetPercent } from "./budgetUtils";

describe("budget utilities", () => {
  it("calculates used percentage and remaining amount", () => {
    expect(calculateBudgetStatus(750, 1000)).toEqual({
      percent: 75,
      arcPercent: 75,
      overBudget: false,
      delta: 250,
    });
  });

  it("caps the donut arc at 100 percent when spending is over budget", () => {
    expect(calculateBudgetStatus(1250, 1000)).toEqual({
      percent: 125,
      arcPercent: 100,
      overBudget: true,
      delta: 250,
    });
  });

  it("handles a zero budget safely", () => {
    expect(calculateBudgetStatus(500, 0)).toEqual({
      percent: 0,
      arcPercent: 0,
      overBudget: false,
      delta: 500,
    });
  });

  it("keeps the donut arc capped for extremely high percentages", () => {
    const result = calculateBudgetStatus(5_560_171.98, 16_778.77);
    expect(result.percent).toBe(33138);
    expect(result.arcPercent).toBe(100);
    expect(result.overBudget).toBe(true);
    expect(result.delta).toBeCloseTo(5_543_393.21, 2);
  });
});

describe("budget percent formatting", () => {
  it("keeps ordinary percentages readable", () => {
    expect(formatBudgetPercent(116)).toBe("116%");
  });

  it("uses compact notation in the donut", () => {
    expect(formatBudgetPercent(1500, { compact: true })).toBe("1.5K%");
  });

  it("caps absurd percentages so they cannot break the layout", () => {
    expect(formatBudgetPercent(961502895799873400)).toBe("9,999%+");
    expect(formatBudgetPercent(961502895799873400, { compact: true })).toBe(
      "9.9K%+",
    );
  });
});
