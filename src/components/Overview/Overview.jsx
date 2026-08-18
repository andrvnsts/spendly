import { useMemo } from "react";
import {
  calculateBudgetStatus,
  formatBudgetPercent,
} from "../../utils/budgetUtils";
import { convertCurrency } from "../../utils/currencyUtils";
import { labelMonth } from "../../utils/dateUtils";
import DynamicSpendingChart from "../DynamicSpendingChart/DynamicSpendingChart";
import Icon from "../Icons/Icons";
import Money from "../Money/Money";
import RecentRow from "../RecentRow/RecentRow";
import "./Overview.css";

export default function Overview({
  selectedMonth,
  monthTotals,
  cumulativeBalance,
  transactions,
  budget,
  openAdd,
  openBudget,
  openTransactions,
  customCategories,
  currency,
  fx,
}) {
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);
  const {
    percent: budgetPercent,
    arcPercent: budgetArcPercent,
    overBudget,
    delta: budgetDelta,
  } = calculateBudgetStatus(monthTotals.expenses, budget);
  const compactBudgetPercent = formatBudgetPercent(budgetPercent, {
    compact: true,
  });
  const budgetPercentLabel = formatBudgetPercent(budgetPercent);
  const topCategory = useMemo(() => {
    const map = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach(
        (t) =>
          (map[t.category] =
            (map[t.category] || 0) +
            convertCurrency(
              Number(t.amount),
              t.currency || "USD",
              currency,
              fx,
            )),
      );
    const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
    return sorted[0] || null;
  }, [transactions, currency, fx]);

  return (
    <>
      <section className="welcome-row">
        <div>
          <span className="eyebrow dark">{labelMonth(selectedMonth)}</span>
          <h1>{labelMonth(selectedMonth).split(" ")[0]} overview</h1>
          <p>Income, spending and budget for the selected month.</p>
        </div>
      </section>

      <section className="overview-grid top-grid">
        <article className="balance-card">
          <div className="balance-glow one" />
          <div className="balance-glow two" />
          <span className="eyebrow">
            Balance through {labelMonth(selectedMonth)}
          </span>
          <h2>
            <Money value={cumulativeBalance} currency={currency} />
          </h2>
          <div className="month-summary">
            <div className="summary-income">
              <span className="summary-label">Income this month</span>
              <strong className="positive">
                <Money
                  value={monthTotals.income}
                  currency={currency}
                  sign="+"
                />
              </strong>
            </div>
            <div className="summary-expense">
              <span className="summary-label">Spent this month</span>
              <strong className="negative">
                <Money
                  value={monthTotals.expenses}
                  currency={currency}
                  sign="−"
                />
              </strong>
            </div>
          </div>
          <div className="balance-actions">
            <button className="income-action" onClick={() => openAdd("income")}>
              <i className="income">
                <Icon name="plus" size={16} />
              </i>
              Add income
            </button>
            <button
              className="expense-action"
              onClick={() => openAdd("expense")}
            >
              <i className="expense">
                <Icon name="minus" size={16} />
              </i>
              Add expense
            </button>
          </div>
        </article>

        <article
          className={`card budget-card ${overBudget ? "over-budget" : ""}`}
        >
          <div className="section-head">
            <div>
              <span className="eyebrow dark">Monthly budget</span>
              <h3>
                <Money value={monthTotals.expenses} currency={currency} />{" "}
                <small>
                  of <Money value={budget} currency={currency} />
                </small>
              </h3>
            </div>
            <div
              className={`donut ${overBudget ? "danger" : ""}`}
              style={{ "--pct": `${budgetArcPercent * 3.6}deg` }}
            >
              <div>
                <strong
                  className={budgetPercent >= 1000 ? "compact-percent" : ""}
                >
                  {compactBudgetPercent}
                </strong>
                <span>{overBudget ? "over" : "used"}</span>
              </div>
            </div>
          </div>
          <div className="budget-copy">
            <span className={overBudget ? "budget-alert" : "budget-ok"}>
              <Money value={budgetDelta} currency={currency} />{" "}
              {overBudget ? "over budget" : "left"}
            </span>
            {overBudget && (
              <div className="budget-warning">
                <strong>{budgetPercentLabel} of budget used.</strong> You’ve
                exceeded your monthly limit. Consider reviewing the biggest
                expenses.
              </div>
            )}
            {topCategory && (
              <small>
                Top category: {topCategory[0]} ·{" "}
                <Money value={topCategory[1]} currency={currency} />
              </small>
            )}
          </div>
          <button className="secondary-button wide" onClick={openBudget}>
            Edit budget
          </button>
        </article>
      </section>

      <section className="overview-grid lower-grid">
        <article className="card chart-card">
          <div className="section-head simple">
            <div>
              <span className="eyebrow dark">Spending by week</span>
              <h3>
                <Money value={monthTotals.expenses} currency={currency} /> spent
                in {labelMonth(selectedMonth)}
              </h3>
            </div>
          </div>
          <DynamicSpendingChart
            month={selectedMonth}
            transactions={transactions}
            currency={currency}
            fx={fx}
          />
        </article>

        <article className="card recent-card">
          <div className="section-head simple">
            <div>
              <span className="eyebrow dark">Recent activity</span>
              <h3>Latest transactions</h3>
            </div>
            <button className="text-button" onClick={openTransactions}>
              See all
            </button>
          </div>
          <div className="recent-list">
            {recent.length ? (
              recent.map((t) => (
                <RecentRow
                  key={t.id}
                  transaction={t}
                  customCategories={customCategories}
                  currency={currency}
                  fx={fx}
                />
              ))
            ) : (
              <div className="empty-compact">
                No transactions in this month yet.
              </div>
            )}
          </div>
        </article>
      </section>
    </>
  );
}
