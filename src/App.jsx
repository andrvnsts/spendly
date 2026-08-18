import { useEffect, useMemo, useState } from "react";
import BudgetModal from "./components/BudgetModal/BudgetModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal/DeleteConfirmModal";
import Header from "./components/Header/Header";
import Overview from "./components/Overview/Overview";
import Toast from "./components/Toast/Toast";
import TransactionModal from "./components/TransactionModal/TransactionModal";
import TransactionsPage from "./components/TransactionsPage/TransactionsPage";
import { BASE_EXPENSE_CATEGORIES } from "./constants/spendlyConstants";
import { useBudgets } from "./hooks/useBudgets";
import { useCurrency } from "./hooks/useCurrency";
import { useCustomCategories } from "./hooks/useCustomCategories";
import { useTheme } from "./hooks/useTheme";
import { useTransactions } from "./hooks/useTransactions";
import { convertCurrency } from "./utils/currencyUtils";
import { monthKeyFromDate, todayMonth } from "./utils/dateUtils";

export default function App() {
  const { transactions, saveTransaction, deleteTransaction, replaceCategory } =
    useTransactions();
  const { budgets, saveBudget } = useBudgets();
  const { customCategories, addCustomCategory, removeCustomCategory } =
    useCustomCategories();
  const { theme, toggleTheme } = useTheme();
  const { currency, setCurrency, fx } = useCurrency();

  const [page, setPage] = useState("overview");
  const [selectedMonth, setSelectedMonth] = useState(todayMonth);
  const [modal, setModal] = useState(null);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [toast, setToast] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  const allExpenseCategories = useMemo(
    () => [
      ...BASE_EXPENSE_CATEGORIES,
      ...customCategories.map((category) => category.name),
    ],
    [customCategories],
  );

  const availableMonths = useMemo(() => {
    const months = new Set();
    const current = new Date();

    for (let i = 0; i < 12; i += 1) {
      const date = new Date(current.getFullYear(), current.getMonth() - i, 1);

      months.add(
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`,
      );
    }

    transactions.forEach((transaction) => {
      const month = monthKeyFromDate(transaction.date);

      if (/^\d{4}-\d{2}$/.test(month)) {
        months.add(month);
      }
    });

    Object.keys(budgets).forEach((month) => {
      if (/^\d{4}-\d{2}$/.test(month)) {
        months.add(month);
      }
    });

    return [...months].sort((left, right) => right.localeCompare(left));
  }, [transactions, budgets]);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    if (!availableMonths.includes(selectedMonth)) {
      setSelectedMonth(availableMonths[0] || todayMonth);
    }
  }, [availableMonths, selectedMonth]);

  const monthTransactions = useMemo(
    () =>
      transactions.filter(
        (transaction) => monthKeyFromDate(transaction.date) === selectedMonth,
      ),
    [transactions, selectedMonth],
  );

  const monthTotals = useMemo(() => {
    const income = monthTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce(
        (sum, transaction) =>
          sum +
          convertCurrency(
            Number(transaction.amount),
            transaction.currency || "USD",
            currency,
            fx,
          ),
        0,
      );

    const expenses = monthTransactions
      .filter((transaction) => transaction.type === "expense")
      .reduce(
        (sum, transaction) =>
          sum +
          convertCurrency(
            Number(transaction.amount),
            transaction.currency || "USD",
            currency,
            fx,
          ),
        0,
      );

    return { income, expenses };
  }, [monthTransactions, currency, fx]);

  const cumulativeBalance = useMemo(
    () =>
      transactions
        .filter(
          (transaction) => monthKeyFromDate(transaction.date) <= selectedMonth,
        )
        .reduce(
          (sum, transaction) =>
            sum +
            (transaction.type === "income" ? 1 : -1) *
              convertCurrency(
                Number(transaction.amount),
                transaction.currency || "USD",
                currency,
                fx,
              ),
          0,
        ),
    [transactions, selectedMonth, currency, fx],
  );

  const rawBudget = budgets[selectedMonth] || { amount: 2500, currency: "USD" };
  const budgetSpec =
    typeof rawBudget === "number"
      ? { amount: rawBudget, currency: "USD" }
      : {
          amount: Number(rawBudget.amount) || 2500,
          currency: rawBudget.currency || "USD",
        };
  const budget = convertCurrency(
    budgetSpec.amount,
    budgetSpec.currency,
    currency,
    fx,
  );

  const filteredTransactions = useMemo(
    () =>
      monthTransactions
        .filter((transaction) =>
          `${transaction.title} ${transaction.category}`
            .toLowerCase()
            .includes(query.toLowerCase()),
        )
        .filter(
          (transaction) =>
            typeFilter === "all" || transaction.type === typeFilter,
        )
        .filter(
          (transaction) =>
            categoryFilter === "all" || transaction.category === categoryFilter,
        )
        .sort((left, right) => right.date.localeCompare(left.date)),
    [monthTransactions, query, typeFilter, categoryFilter],
  );

  const openAdd = (type = "expense") => {
    setEditing({ type, date: `${selectedMonth}-01` });
    setModal("transaction");
  };

  const openEdit = (transaction) => {
    setEditing(transaction);
    setModal("transaction");
  };

  const handleSaveTransaction = (data) => {
    const wasEditing = Boolean(editing?.id);
    saveTransaction(editing, data);
    setSelectedMonth(monthKeyFromDate(data.date));
    setModal(null);
    setEditing(null);
    setToast(wasEditing ? "Transaction updated" : "Transaction added");
  };

  const handleAddCategory = (name) => {
    const result = addCustomCategory(name);
    if (result.ok) setToast("Category added");
    return result;
  };

  const handleRemoveCategory = (name) => {
    if (!removeCustomCategory(name)) return;

    const affected = transactions.filter(
      (transaction) => transaction.category === name,
    ).length;
    if (affected) replaceCategory(name, "Other");
    if (categoryFilter === name) setCategoryFilter("all");

    setToast(
      affected
        ? `Category removed · ${affected} transaction${affected === 1 ? "" : "s"} moved to Other`
        : "Category removed",
    );
  };

  const confirmRemove = () => {
    if (!pendingDelete) return;
    deleteTransaction(pendingDelete.id);
    setModal(null);
    setPendingDelete(null);
    setToast("Transaction deleted");
  };

  const handleSaveBudget = (value) => {
    saveBudget(selectedMonth, value);
    setModal(null);
    setToast("Budget updated");
  };

  return (
    <div className="app">
      <Header
        page={page}
        setPage={setPage}
        selectedMonth={selectedMonth}
        setSelectedMonth={setSelectedMonth}
        months={availableMonths}
        openAdd={openAdd}
        theme={theme}
        toggleTheme={toggleTheme}
        currency={currency}
        setCurrency={(value) => {
          setCurrency(value);
          setToast(`Viewing values in ${value}`);
        }}
        fx={fx}
      />

      <main className="content">
        {page === "overview" ? (
          <Overview
            selectedMonth={selectedMonth}
            monthTotals={monthTotals}
            cumulativeBalance={cumulativeBalance}
            transactions={monthTransactions}
            budget={budget}
            openAdd={openAdd}
            openBudget={() => setModal("budget")}
            openTransactions={() => setPage("transactions")}
            customCategories={customCategories}
            currency={currency}
            fx={fx}
          />
        ) : (
          <TransactionsPage
            transactions={filteredTransactions}
            selectedMonth={selectedMonth}
            query={query}
            setQuery={setQuery}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            expenseCategories={allExpenseCategories}
            customCategories={customCategories}
            openEdit={openEdit}
            remove={(transaction) => {
              setPendingDelete(transaction);
              setModal("delete");
            }}
            removeCategory={handleRemoveCategory}
            currency={currency}
            fx={fx}
          />
        )}
      </main>

      {modal === "transaction" && (
        <TransactionModal
          initial={editing}
          expenseCategories={allExpenseCategories}
          customCategories={customCategories}
          onAddCategory={handleAddCategory}
          onRemoveCategory={handleRemoveCategory}
          onClose={() => {
            setModal(null);
            setEditing(null);
          }}
          onSave={handleSaveTransaction}
          displayCurrency={currency}
        />
      )}

      {modal === "budget" && (
        <BudgetModal
          month={selectedMonth}
          budgetSpec={budgetSpec}
          onClose={() => setModal(null)}
          onSave={handleSaveBudget}
          displayCurrency={currency}
        />
      )}

      {modal === "delete" && pendingDelete && (
        <DeleteConfirmModal
          transaction={pendingDelete}
          onClose={() => {
            setModal(null);
            setPendingDelete(null);
          }}
          onConfirm={confirmRemove}
        />
      )}

      <Toast message={toast} />
    </div>
  );
}
