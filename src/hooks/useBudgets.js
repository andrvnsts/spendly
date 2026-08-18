import { useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/spendlyConstants";
import { todayMonth } from "../utils/dateUtils";

const relativeMonth = (monthOffset) => {
  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() + monthOffset);

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

function readBudgets() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.budgets) || "null",
    );
    if (stored) return stored;
  } catch {}

  const oldBudget =
    Number(localStorage.getItem(STORAGE_KEYS.oldBudget)) || 2500;
  return {
    [todayMonth]: oldBudget,
    [relativeMonth(-1)]: 2500,
  };
}

export function useBudgets() {
  const [budgets, setBudgets] = useState(readBudgets);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.budgets, JSON.stringify(budgets));
  }, [budgets]);

  const saveBudget = (month, value) => {
    setBudgets((current) => ({ ...current, [month]: value }));
  };

  return { budgets, saveBudget };
}
