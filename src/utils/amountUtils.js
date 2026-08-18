import { MAX_MONEY_AMOUNT } from "../constants/spendlyConstants";

const compactAmount = (value) =>
  String(value ?? "")
    .trim()
    .replace(/\s+/g, "");

const separatorInfo = (raw) => {
  const commaPositions = [...raw.matchAll(/,/g)].map((match) => match.index);
  const dotPositions = [...raw.matchAll(/\./g)].map((match) => match.index);

  if (commaPositions.length && dotPositions.length) {
    const commaLast = commaPositions.at(-1);
    const dotLast = dotPositions.at(-1);
    return commaLast > dotLast
      ? { decimal: ",", thousands: "." }
      : { decimal: ".", thousands: "," };
  }

  const separator = commaPositions.length
    ? ","
    : dotPositions.length
      ? "."
      : null;
  if (!separator) return { decimal: null, thousands: null };

  const positions = separator === "," ? commaPositions : dotPositions;
  if (positions.length > 1) return { decimal: null, thousands: separator };

  const digitsAfter = raw.length - positions[0] - 1;
  if (digitsAfter <= 2) return { decimal: separator, thousands: null };
  if (digitsAfter === 3) return { decimal: null, thousands: separator };
  return { decimal: separator, thousands: null };
};

const parseAmount = (value) => {
  const raw = compactAmount(value);
  if (!raw || /[^0-9.,]/.test(raw)) return NaN;

  const { decimal, thousands } = separatorInfo(raw);

  if (decimal && thousands) {
    if ((raw.match(new RegExp(`\\${decimal}`, "g")) || []).length !== 1)
      return NaN;
    const [integerPart, fractionPart = ""] = raw.split(decimal);
    const groups = integerPart.split(thousands);
    if (!groups[0] || groups[0].length > 3) return NaN;
    if (groups.slice(1).some((group) => !/^\d{3}$/.test(group))) return NaN;
    if (!/^\d{1,2}$/.test(fractionPart)) return NaN;
    return Number(`${groups.join("")}.${fractionPart}`);
  }

  if (thousands) {
    const groups = raw.split(thousands);
    if (!groups[0] || groups[0].length > 3) return NaN;
    if (groups.slice(1).some((group) => !/^\d{3}$/.test(group))) return NaN;
    return Number(groups.join(""));
  }

  if (decimal) {
    if ((raw.match(new RegExp(`\\${decimal}`, "g")) || []).length !== 1)
      return NaN;
    const [integerPart, fractionPart = ""] = raw.split(decimal);
    if (!/^\d+$/.test(integerPart)) return NaN;
    if (!/^\d{1,2}$/.test(fractionPart)) return NaN;
    return Number(`${integerPart}.${fractionPart}`);
  }

  return /^\d+$/.test(raw) ? Number(raw) : NaN;
};

export const normalizeAmountNumber = (value) => parseAmount(value);

export const amountFormatError = (value, { final = false } = {}) => {
  const raw = compactAmount(value);
  if (!raw) return "";
  if (/[^0-9.,]/.test(raw)) return "Use numbers only.";

  if (!final && /[.,]$/.test(raw)) {
    const prefix = raw.slice(0, -1);
    if (/^\d[\d.,]*$/.test(prefix)) return "";
  }

  const numeric = parseAmount(raw);
  if (!Number.isFinite(numeric))
    return "Enter a valid amount. You can use . or , for decimals.";
  if (numeric > MAX_MONEY_AMOUNT)
    return "Maximum supported amount is 999,999,999,999.99.";
  return "";
};

export const formatAmountInput = (value) => {
  const raw = compactAmount(value);
  const numeric = parseAmount(raw);
  if (!Number.isFinite(numeric)) return String(value ?? "");

  const { decimal } = separatorInfo(raw);
  const locale = decimal === "," ? "de-DE" : "en-US";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);
};
