import { CURRENCY_OPTIONS } from "../../constants/spendlyConstants";
import { labelMonth } from "../../utils/dateUtils";
import Icon from "../Icons/Icons";
import SelectMenu from "../SelectMenu/SelectMenu";
import "./Header.css";

export default function Header({
  page,
  setPage,
  selectedMonth,
  setSelectedMonth,
  months,
  openAdd,
  theme,
  toggleTheme,
  currency,
  setCurrency,
  fx,
}) {
  return (
    <header className="header">
      <div className="header-inner">
        <button
          className="brand"
          onClick={() => setPage("overview")}
          aria-label="Spendly overview"
        >
          <span className="brand-mark">S</span>
          <strong>Spendly</strong>
        </button>
        <nav className="top-nav" aria-label="Primary navigation">
          <button
            className={page === "overview" ? "active" : ""}
            onClick={() => setPage("overview")}
          >
            <Icon name="overview" size={17} />
            Overview
          </button>
          <button
            className={page === "transactions" ? "active" : ""}
            onClick={() => setPage("transactions")}
          >
            <Icon name="transactions" size={17} />
            Transactions
          </button>
        </nav>
        <div className="header-actions">
          <SelectMenu
            className="month-menu"
            value={selectedMonth}
            onChange={setSelectedMonth}
            options={months.map((m) => ({ value: m, label: labelMonth(m) }))}
            icon={<Icon name="calendar" size={17} />}
            ariaLabel="Choose month"
          />
          <SelectMenu
            className="currency-menu"
            value={currency}
            onChange={setCurrency}
            options={CURRENCY_OPTIONS}
            ariaLabel={`Display currency · NBRB rates ${fx?.date || ""}`}
          />
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            title={theme === "dark" ? "Light theme" : "Dark theme"}
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
          </button>
          <button
            className="primary-button header-add-button"
            onClick={() => openAdd("expense")}
          >
            <Icon name="plus" size={18} />
            <span className="add-transaction-label">Add transaction</span>
          </button>
        </div>
      </div>
    </header>
  );
}
