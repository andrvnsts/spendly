import { convertCurrency } from "../../utils/currencyUtils";
import { labelMonth, prettyDate } from "../../utils/dateUtils";
import CategoryIcon from "../CategoryIcon/CategoryIcon";
import Icon from "../Icons/Icons";
import Money from "../Money/Money";
import SelectMenu from "../SelectMenu/SelectMenu";
import "./TransactionsPage.css";

export default function TransactionsPage({
  transactions,
  selectedMonth,
  query,
  setQuery,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  expenseCategories,
  customCategories,
  openEdit,
  remove,
  removeCategory,
  currency,
  fx,
}) {
  const hasFilters =
    Boolean(query) || typeFilter !== "all" || categoryFilter !== "all";
  const resetFilters = () => {
    setQuery("");
    setTypeFilter("all");
    setCategoryFilter("all");
  };
  return (
    <section className="transactions-view">
      <div className="page-title-row">
        <div>
          <span className="eyebrow dark">{labelMonth(selectedMonth)}</span>
          <h1>Transactions</h1>
          <p>Add, edit or remove the entries that power the whole dashboard.</p>
        </div>
      </div>
      <div className="filters card">
        <div className="search-box">
          <Icon name="search" size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions"
            aria-label="Search transactions"
          />
          {query && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <Icon name="close" size={15} />
            </button>
          )}
        </div>
        <SelectMenu
          className="filter-menu"
          value={typeFilter}
          onChange={(value) => {
            setTypeFilter(value);
            if (value === "income") setCategoryFilter("all");
          }}
          options={[
            { value: "all", label: "All types" },
            { value: "income", label: "Income" },
            { value: "expense", label: "Expenses" },
          ]}
          ariaLabel="Filter by type"
        />
        <SelectMenu
          className="filter-menu"
          value={categoryFilter}
          onChange={setCategoryFilter}
          options={[
            { value: "all", label: "All categories" },
            ...expenseCategories.map((c) => ({
              value: c,
              label: c,
              removable: customCategories.some((item) => item.name === c),
            })),
          ]}
          onRemoveOption={removeCategory}
          ariaLabel="Filter by category"
        />
      </div>
      <div className="transactions-card card">
        <div className="table-head">
          <span>Transaction</span>
          <span>Category</span>
          <span>Date</span>
          <span>Amount</span>
          <span />
        </div>
        <div>
          {transactions.length ? (
            transactions.map((t) => (
              <div className="table-row" key={t.id}>
                <div className="transaction-main">
                  <CategoryIcon
                    category={t.category}
                    title={t.title}
                    customCategories={customCategories}
                  />
                  <div>
                    <strong title={t.title}>{t.title}</strong>
                    <span>{t.type === "income" ? "Income" : "Expense"}</span>
                  </div>
                </div>
                <span
                  className="category-cell"
                  title={t.type === "income" ? "Not applicable" : t.category}
                >
                  {t.type === "income" ? "—" : t.category}
                </span>
                <span className="date-cell">{prettyDate(t.date)}</span>
                <b className={`${t.type} amount-cell`}>
                  <Money
                    value={convertCurrency(
                      Number(t.amount),
                      t.currency || "USD",
                      currency,
                      fx,
                    )}
                    currency={currency}
                    sign={t.type === "income" ? "+" : "−"}
                  />
                </b>
                <div className="row-actions">
                  <button
                    onClick={() => openEdit(t)}
                    aria-label={`Edit ${t.title}`}
                  >
                    <Icon name="edit" size={16} />
                  </button>
                  <button
                    className="delete-action"
                    onClick={() => remove(t)}
                    aria-label={`Delete ${t.title}`}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div>◎</div>
              <h3>No transactions found</h3>
              <p>
                {hasFilters
                  ? "Nothing matches the current search or filters."
                  : "Add your first transaction for this month."}
              </p>
              {hasFilters && (
                <button
                  type="button"
                  className="secondary-button reset-filters"
                  onClick={resetFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
