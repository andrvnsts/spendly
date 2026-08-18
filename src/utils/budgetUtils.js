export const calculateBudgetStatus = (expenses, budget) => {
  const safeExpenses = Math.max(0, Number(expenses) || 0);
  const safeBudget = Math.max(0, Number(budget) || 0);
  const percent =
    safeBudget > 0 ? Math.round((safeExpenses / safeBudget) * 100) : 0;

  return {
    percent,
    arcPercent: Math.min(100, percent),
    overBudget: safeBudget > 0 && safeExpenses > safeBudget,
    delta: Math.abs(safeBudget - safeExpenses),
  };
};

export const formatBudgetPercent = (percent, { compact = false } = {}) => {
  const safePercent = Math.max(0, Math.round(Number(percent) || 0));
  if (safePercent > 9999) return compact ? "9.9K%+" : "9,999%+";
  if (compact && safePercent >= 1000) {
    return `${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(safePercent)}%`;
  }
  return `${safePercent.toLocaleString("en-US")}%`;
};
