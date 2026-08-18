import { useEffect, useState } from "react";
import {
  CURRENCY_OPTIONS,
  FALLBACK_FX,
  FX_API_URL,
  STORAGE_KEYS,
} from "../constants/spendlyConstants";
import { localTodayDate } from "../utils/dateUtils";

function readCurrency() {
  const saved = localStorage.getItem(STORAGE_KEYS.currency);
  return CURRENCY_OPTIONS.some((option) => option.value === saved)
    ? saved
    : "USD";
}

function readFx() {
  try {
    return (
      JSON.parse(localStorage.getItem(STORAGE_KEYS.fxRates) || "null") ||
      FALLBACK_FX
    );
  } catch {
    return FALLBACK_FX;
  }
}

export function useCurrency() {
  const [currency, setCurrency] = useState(readCurrency);
  const [fx, setFx] = useState(readFx);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currency, currency);
  }, [currency]);

  useEffect(() => {
    let alive = true;

    fetch(FX_API_URL)
      .then((response) => {
        if (!response.ok) throw new Error("FX request failed");
        return response.json();
      })
      .then((rows) => {
        if (!alive || !Array.isArray(rows)) return;

        const rates = { BYN: 1 };
        let date = "";

        rows.forEach((row) => {
          if (["USD", "EUR", "GBP", "RUB"].includes(row.Cur_Abbreviation)) {
            rates[row.Cur_Abbreviation] =
              Number(row.Cur_OfficialRate) / Number(row.Cur_Scale || 1);
            if (!date && row.Date) date = String(row.Date).slice(0, 10);
          }
        });

        if (["USD", "EUR", "GBP", "RUB"].every((code) => rates[code])) {
          const next = {
            date: date || localTodayDate(),
            source: "NBRB",
            rates,
          };
          setFx(next);
          localStorage.setItem(STORAGE_KEYS.fxRates, JSON.stringify(next));
        }
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, []);

  return { currency, setCurrency, fx };
}
