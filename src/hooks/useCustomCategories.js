import { useEffect, useState } from "react";
import {
  BASE_EXPENSE_CATEGORIES,
  CUSTOM_TONE_CYCLE,
  STORAGE_KEYS,
} from "../constants/spendlyConstants";

function readCategories() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.customCategories) || "[]",
    );

    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function useCustomCategories() {
  const [customCategories, setCustomCategories] = useState(readCategories);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.customCategories,
      JSON.stringify(customCategories),
    );
  }, [customCategories]);

  const addCustomCategory = (name) => {
    const clean = name.trim().replace(/\s+/g, " ");
    const allCategories = [
      ...BASE_EXPENSE_CATEGORIES,
      ...customCategories.map((category) => category.name),
    ];

    if (!clean) return { ok: false, error: "Enter a category name." };
    if (clean.length < 2)
      return { ok: false, error: "Use at least 2 characters." };
    if (clean.length > 28)
      return { ok: false, error: "Keep the category under 28 characters." };
    if (
      allCategories.some(
        (category) => category.toLowerCase() === clean.toLowerCase(),
      )
    ) {
      return { ok: false, error: "That category already exists." };
    }

    const next = {
      id: crypto.randomUUID(),
      name: clean,
      tone: CUSTOM_TONE_CYCLE[
        customCategories.length % CUSTOM_TONE_CYCLE.length
      ],
    };

    setCustomCategories((current) => [...current, next]);
    return { ok: true, name: clean };
  };

  const removeCustomCategory = (name) => {
    const exists = customCategories.some((category) => category.name === name);
    if (!exists) return false;
    setCustomCategories((current) =>
      current.filter((category) => category.name !== name),
    );
    return true;
  };

  return { customCategories, addCustomCategory, removeCustomCategory };
}
