import { useEffect, useState } from "react";
import { STORAGE_KEYS } from "../constants/spendlyConstants";
import { seedTransactions } from "../data/seedTransactions";

function readTransactions() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.transactions) || "null",
    );

    return Array.isArray(stored) ? stored : seedTransactions;
  } catch {
    return seedTransactions;
  }
}

export function useTransactions() {
  const [transactions, setTransactions] = useState(readTransactions);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify(transactions),
    );
  }, [transactions]);

  const saveTransaction = (editing, data) => {
    if (editing?.id) {
      setTransactions((current) =>
        current.map((transaction) =>
          transaction.id === editing.id
            ? { ...transaction, ...data }
            : transaction,
        ),
      );
      return;
    }

    setTransactions((current) => [
      { id: crypto.randomUUID(), ...data },
      ...current,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((current) =>
      current.filter((transaction) => transaction.id !== id),
    );
  };

  const replaceCategory = (fromCategory, toCategory = "Other") => {
    setTransactions((current) =>
      current.map((transaction) =>
        transaction.category === fromCategory
          ? { ...transaction, category: toCategory }
          : transaction,
      ),
    );
  };

  return {
    transactions,
    saveTransaction,
    deleteTransaction,
    replaceCategory,
  };
}
