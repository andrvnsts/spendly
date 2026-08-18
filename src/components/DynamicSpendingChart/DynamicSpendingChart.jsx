import { useMemo } from "react";
import { convertCurrency, moneyText } from "../../utils/currencyUtils";
import { labelMonth } from "../../utils/dateUtils";
import Money from "../Money/Money";
import "./DynamicSpendingChart.css";

export default function DynamicSpendingChart({
  month,
  transactions,
  currency,
  fx,
}) {
  const data = useMemo(() => {
    const [year, mon] = month.split("-").map(Number);
    const daysInMonth = new Date(year, mon, 0).getDate();
    const weeks = Math.ceil(daysInMonth / 7);
    const totals = Array.from({ length: weeks }, (_, i) => ({
      label: `Week ${i + 1}`,
      value: 0,
      from: i * 7 + 1,
      to: Math.min((i + 1) * 7, daysInMonth),
    }));
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        const day = Number(t.date.slice(8, 10));
        const index = Math.min(weeks - 1, Math.floor((day - 1) / 7));
        totals[index].value += convertCurrency(
          Number(t.amount),
          t.currency || "USD",
          currency,
          fx,
        );
      });
    return totals;
  }, [month, transactions, currency, fx]);
  const dataMax = Math.max(...data.map((d) => d.value), 0);

  const scaleStep =
    10 ** Math.max(0, Math.floor(Math.log10(Math.max(dataMax, 1))) - 1);

  const max =
    dataMax === 0 ? 1 : Math.ceil((dataMax * 1.05) / scaleStep) * scaleStep;
  return (
    <div
      className="dynamic-chart"
      role="img"
      aria-label={`Weekly expenses for ${labelMonth(month)}`}
    >
      <div className="chart-scale">
        <span>
          <Money value={max} currency={currency} />
        </span>
        <span>
          <Money value={max / 2} currency={currency} />
        </span>
        <span>
          <Money value={0} currency={currency} />
        </span>
      </div>
      <div className="bars-area">
        {data.map((item) => {
          const height =
            item.value === 0 ? 2 : Math.max(7, (item.value / max) * 100);
          return (
            <div
              className="bar-column"
              key={item.label}
              title={`${item.label}: ${moneyText(item.value, currency)}`}
            >
              <div className="bar-value">
                {item.value ? (
                  <Money value={item.value} currency={currency} />
                ) : (
                  "—"
                )}
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ height: `${height}%` }} />
              </div>
              <div className="bar-label">
                <strong>{item.label}</strong>
                <span>
                  {item.from}–{item.to}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
