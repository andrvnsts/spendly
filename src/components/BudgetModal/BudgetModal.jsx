import { useState } from "react";
import { CURRENCY_OPTIONS } from "../../constants/spendlyConstants";
import {
  amountFormatError,
  formatAmountInput,
  normalizeAmountNumber,
} from "../../utils/amountUtils";
import { labelMonth } from "../../utils/dateUtils";
import Icon from "../Icons/Icons";
import SelectMenu from "../SelectMenu/SelectMenu";

export default function BudgetModal({
  month,
  budgetSpec,
  onClose,
  onSave,
  displayCurrency,
}) {
  const [value, setValue] = useState(budgetSpec.amount);
  const [budgetCurrency, setBudgetCurrency] = useState(
    budgetSpec.currency || displayCurrency || "USD",
  );
  const [error, setError] = useState("");
  const updateValue = (raw) => {
    if (/[^0-9.,\s]/.test(raw)) {
      setError("Use numbers only.");
      return;
    }
    setValue(raw);
    setError(amountFormatError(raw));
  };
  const finishValue = () => {
    if (String(value).trim() === "") return;
    const finalError = amountFormatError(value, { final: true });
    if (finalError) {
      setError(finalError);
      return;
    }
    setValue(formatAmountInput(value));
  };
  const submit = (e) => {
    e.preventDefault();
    const formatError = amountFormatError(value, { final: true });
    const numeric = normalizeAmountNumber(value);
    if (String(value).trim() === "") {
      setError("Enter a monthly budget.");
      return;
    }
    if (formatError) {
      setError(formatError);
      return;
    }
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setError("Budget must be greater than 0.");
      return;
    }
    onSave({ amount: numeric, currency: budgetCurrency });
  };
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        className="modal small"
        role="dialog"
        aria-modal="true"
        aria-label="Edit monthly budget"
        onSubmit={submit}
        noValidate
      >
        <div className="modal-head">
          <div>
            <span className="eyebrow dark">{labelMonth(month)}</span>
            <h2>Edit monthly budget</h2>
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
        <label className={error ? "field-invalid" : ""}>
          Budget amount
          <div className="amount-currency-row">
            <div
              className={`input-with-action ${String(value) !== "" ? "has-value" : ""}`}
            >
              <input
                autoFocus
                type="text"
                inputMode="decimal"
                value={value}
                onChange={(e) => updateValue(e.target.value)}
                onBlur={finishValue}
                aria-invalid={Boolean(error)}
              />
              {String(value) !== "" && (
                <button
                  type="button"
                  className="input-clear"
                  onClick={() => {
                    setValue("");
                    setError("");
                  }}
                  aria-label="Clear budget"
                >
                  <Icon name="close" size={14} />
                </button>
              )}
            </div>
            <SelectMenu
              className="modal-currency-menu"
              value={budgetCurrency}
              onChange={setBudgetCurrency}
              options={CURRENCY_OPTIONS}
              ariaLabel="Budget currency"
            />
          </div>
          {error && <small className="validation-message">{error}</small>}
        </label>
        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button">Save budget</button>
        </div>
      </form>
    </div>
  );
}
