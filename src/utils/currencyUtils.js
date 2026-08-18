import {
  CURRENCY_OPTIONS,
  FALLBACK_FX,
  LEGACY_CURRENCY_META,
} from "../constants/spendlyConstants";

export const currencyMeta = (code) =>
  CURRENCY_OPTIONS.find((item) => item.value === code) ||
  LEGACY_CURRENCY_META[code] ||
  CURRENCY_OPTIONS[0];

export const formatAmount = (value) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(Number(value) || 0));

export const moneyText = (value, currency = "USD") => {
  const numeric = Number(value) || 0;
  const meta = currencyMeta(currency);
  const sign = numeric < 0 ? "−" : "";
  const amount = formatAmount(numeric);

  if (meta.placement === "suffix") return `${sign}${amount} ${meta.symbol}`;
  return `${sign}${meta.symbol}${amount}`;
};

const ratePerUnit = (currency, fx) =>
  currency === "BYN" ? 1 : Number(fx?.rates?.[currency]) || null;

export const convertCurrency = (
  amount,
  from = "USD",
  to = "USD",
  fx = FALLBACK_FX,
) => {
  const numeric = Number(amount) || 0;
  if (from === to) return numeric;

  const fromRate = ratePerUnit(from, fx);
  const toRate = ratePerUnit(to, fx);
  if (!fromRate || !toRate) return numeric;

  return (numeric * fromRate) / toRate;
};
