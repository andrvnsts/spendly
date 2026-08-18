import { useState } from "react";
import { CURRENCY_OPTIONS } from "../../constants/spendlyConstants";
import {
  amountFormatError,
  formatAmountInput,
  normalizeAmountNumber,
} from "../../utils/amountUtils";
import { localTodayDate } from "../../utils/dateUtils";
import Icon from "../Icons/Icons";
import SelectMenu from "../SelectMenu/SelectMenu";
import "./TransactionModal.css";

export default function TransactionModal({
  initial,
  expenseCategories,
  customCategories,
  onAddCategory,
  onRemoveCategory,
  onClose,
  onSave,
  displayCurrency,
}) {
  const [type, setType] = useState(initial?.type || "expense");
  const [title, setTitle] = useState(initial?.title || "");
  const [category, setCategory] = useState(
    initial?.category ||
      (initial?.type === "income" ? "Income" : "Food & Drinks"),
  );
  const [entryCurrency, setEntryCurrency] = useState(
    initial?.id
      ? initial?.currency || "USD"
      : initial?.currency || displayCurrency || "USD",
  );
  const [amount, setAmount] = useState(initial?.amount || "");
  const [date, setDate] = useState(initial?.date || localTodayDate());
  const [addingCategory, setAddingCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [categoryError, setCategoryError] = useState("");
  const [errors, setErrors] = useState({});
  const clearError = (field) =>
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  const updateAmount = (raw) => {
    if (/[^0-9.,\s]/.test(raw)) {
      setErrors((current) => ({ ...current, amount: "Use numbers only." }));
      return;
    }
    setAmount(raw);
    const liveError = amountFormatError(raw);
    setErrors((current) => {
      const next = { ...current };
      if (liveError) next.amount = liveError;
      else delete next.amount;
      return next;
    });
  };
  const finishAmount = () => {
    if (String(amount).trim() === "") return;
    const finalError = amountFormatError(amount, { final: true });
    if (finalError) {
      setErrors((current) => ({ ...current, amount: finalError }));
      return;
    }
    setAmount(formatAmountInput(amount));
  };
  const validate = () => {
    const next = {};
    const cleanTitle = title.trim();
    const formatError = amountFormatError(amount, { final: true });
    const numericAmount = normalizeAmountNumber(amount);
    if (!cleanTitle) next.title = "Enter a transaction title.";
    else if (cleanTitle.length < 2) next.title = "Use at least 2 characters.";
    else if (cleanTitle.length > 60)
      next.title = "Keep the title under 60 characters.";
    if (String(amount).trim() === "") next.amount = "Enter an amount.";
    else if (formatError) next.amount = formatError;
    else if (!Number.isFinite(numericAmount))
      next.amount = "Enter a valid number.";
    else if (numericAmount <= 0) next.amount = "Amount must be greater than 0.";
    if (!date) next.date = "Choose a date.";
    else if (Number.isNaN(new Date(`${date}T12:00:00`).getTime()))
      next.date = "Choose a valid date.";
    if (type === "expense" && !expenseCategories.includes(category))
      next.category = "Choose an expense category.";
    setErrors(next);
    return { valid: Object.keys(next).length === 0, cleanTitle, numericAmount };
  };
  const submit = (e) => {
    e.preventDefault();
    const result = validate();
    if (!result.valid) return;
    onSave({
      type,
      title: result.cleanTitle,
      category: type === "income" ? "Income" : category,
      amount: result.numericAmount,
      currency: entryCurrency,
      date,
    });
  };
  const chooseType = (next) => {
    setType(next);
    setAddingCategory(false);
    setErrors((current) => {
      const copy = { ...current };
      delete copy.category;
      return copy;
    });
    if (next === "expense" && category === "Income")
      setCategory("Food & Drinks");
  };
  const createCategory = () => {
    const result = onAddCategory(newCategory);
    if (!result.ok) {
      setCategoryError(result.error);
      return;
    }
    setCategory(result.name);
    setNewCategory("");
    setCategoryError("");
    setAddingCategory(false);
    clearError("category");
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        className="modal transaction-modal"
        role="dialog"
        aria-modal="true"
        aria-label={initial?.id ? "Edit transaction" : "Add transaction"}
        onSubmit={submit}
        noValidate
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow dark">
              {initial?.id ? "Edit entry" : "New entry"}
            </span>
            <h2>{initial?.id ? "Edit transaction" : "Add transaction"}</h2>
          </div>
          <button
            type="button"
            className="close-button"
            onClick={onClose}
            aria-label="Close"
          >
            <Icon name="close" size={17} />
          </button>
        </div>
        <div className="type-switch">
          <button
            type="button"
            className={type === "expense" ? "active expense" : ""}
            onClick={() => chooseType("expense")}
          >
            Expense
          </button>
          <button
            type="button"
            className={type === "income" ? "active income" : ""}
            onClick={() => chooseType("income")}
          >
            Income
          </button>
        </div>
        <label className={errors.title ? "field-invalid" : ""}>
          Title
          <div className={`input-with-action ${title ? "has-value" : ""}`}>
            <input
              autoFocus
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                clearError("title");
              }}
              placeholder="e.g. Groceries"
              maxLength={60}
              aria-invalid={Boolean(errors.title)}
            />
            {title && (
              <button
                type="button"
                className="input-clear"
                onClick={() => {
                  setTitle("");
                  clearError("title");
                }}
                aria-label="Clear title"
              >
                <Icon name="close" size={14} />
              </button>
            )}
          </div>
          {errors.title && (
            <small className="validation-message">{errors.title}</small>
          )}
        </label>
        <div className="form-grid">
          <label className={errors.amount ? "field-invalid" : ""}>
            Amount
            <div className="amount-currency-row">
              <div
                className={`input-with-action ${String(amount) !== "" ? "has-value" : ""}`}
              >
                <input
                  type="text"
                  inputMode="decimal"
                  value={amount}
                  onChange={(e) => updateAmount(e.target.value)}
                  onBlur={finishAmount}
                  placeholder="0.00"
                  aria-invalid={Boolean(errors.amount)}
                />
                {String(amount) !== "" && (
                  <button
                    type="button"
                    className="input-clear"
                    onClick={() => {
                      setAmount("");
                      clearError("amount");
                    }}
                    aria-label="Clear amount"
                  >
                    <Icon name="close" size={14} />
                  </button>
                )}
              </div>
              <SelectMenu
                className="modal-currency-menu"
                value={entryCurrency}
                onChange={setEntryCurrency}
                options={CURRENCY_OPTIONS}
                ariaLabel="Transaction currency"
              />
            </div>
            {errors.amount && (
              <small className="validation-message">{errors.amount}</small>
            )}
          </label>
          <label className={errors.date ? "field-invalid" : ""}>
            Date
            <input
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                clearError("date");
              }}
              aria-invalid={Boolean(errors.date)}
            />
            {errors.date && (
              <small className="validation-message">{errors.date}</small>
            )}
          </label>
        </div>
        {type === "expense" && (
          <div className={errors.category ? "field-invalid" : ""}>
            <label>
              Category
              <SelectMenu
                className="modal-select"
                value={category}
                onChange={(value) => {
                  setCategory(value);
                  clearError("category");
                }}
                options={expenseCategories.map((c) => ({
                  value: c,
                  label: c,
                  removable: customCategories.some((item) => item.name === c),
                }))}
                onRemoveOption={(name) => {
                  if (category === name) setCategory("Other");
                  onRemoveCategory(name);
                }}
                ariaLabel="Choose expense category"
                footerLabel="Add category"
                onFooterAction={() => {
                  setAddingCategory(true);
                  setCategoryError("");
                }}
              />
            </label>
            {errors.category && (
              <small className="validation-message category-validation">
                {errors.category}
              </small>
            )}
            {addingCategory && (
              <div className="add-category-panel">
                <div className="add-category-heading">
                  <span>
                    <Icon name="tag" size={16} />
                    New category
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAddingCategory(false);
                      setNewCategory("");
                      setCategoryError("");
                    }}
                    aria-label="Cancel adding category"
                  >
                    <Icon name="close" size={14} />
                  </button>
                </div>
                <div className="add-category-row">
                  <input
                    value={newCategory}
                    onChange={(e) => {
                      setNewCategory(e.target.value);
                      setCategoryError("");
                    }}
                    placeholder="e.g. Pets"
                    maxLength={28}
                  />
                  <button
                    type="button"
                    className="mini-primary"
                    onClick={createCategory}
                    disabled={!newCategory.trim()}
                  >
                    Add
                  </button>
                </div>
                {categoryError && (
                  <small className="field-error">{categoryError}</small>
                )}
                <small className="category-help">
                  Custom categories are saved on this device.
                </small>
              </div>
            )}
          </div>
        )}
        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button">
            {initial?.id ? "Save changes" : "Add transaction"}
          </button>
        </div>
      </form>
    </div>
  );
}
