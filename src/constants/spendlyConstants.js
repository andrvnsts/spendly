export const STORAGE_KEYS = {
  transactions: "spendly-transactions-v2",
  budgets: "spendly-budgets-v3",
  oldBudget: "spendly-budget-v2",
  customCategories: "spendly-custom-categories-v1",
  theme: "spendly-theme-v1",
  currency: "spendly-currency-v1",
  fxRates: "spendly-fx-rates-v1",
};

export const FX_API_URL = "https://api.nbrb.by/exrates/rates?periodicity=0";

export const BASE_EXPENSE_CATEGORIES = [
  "Food & Drinks",
  "Shopping",
  "Transport",
  "Subscriptions",
  "Housing",
  "Health",
  "Entertainment",
  "Other",
];

export const CUSTOM_TONE_CYCLE = [
  "teal",
  "purple",
  "blue",
  "pink",
  "orange",
  "red",
  "violet",
  "slate",
];

export const CURRENCY_OPTIONS = [
  {
    value: "USD",
    label: "USD",
    short: "USD",
    symbol: "$",
    placement: "prefix",
  },
  {
    value: "EUR",
    label: "EUR",
    short: "EUR",
    symbol: "€",
    placement: "prefix",
  },
  {
    value: "BYN",
    label: "BYN",
    short: "BYN",
    symbol: "Br",
    placement: "suffix",
  },
  {
    value: "RUB",
    label: "RUB",
    short: "RUB",
    symbol: "₽",
    placement: "suffix",
  },
];

export const LEGACY_CURRENCY_META = {
  GBP: {
    value: "GBP",
    label: "GBP",
    short: "GBP",
    symbol: "£",
    placement: "prefix",
  },
};

export const FALLBACK_FX = {
  date: "2026-08-11",
  source: "NBRB",
  rates: { BYN: 1, USD: 2.9634, EUR: 3.4245, GBP: 3.9989, RUB: 0.03606 },
};

export const MAX_MONEY_AMOUNT = 999_999_999_999.99;
