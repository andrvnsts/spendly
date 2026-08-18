import { convertCurrency, moneyText } from "../../utils/currencyUtils";
import { prettyDate } from "../../utils/dateUtils";
import CategoryIcon from "../CategoryIcon/CategoryIcon";
import Money from "../Money/Money";
import "./RecentRow.css";

export default function RecentRow({
  transaction: t,
  customCategories,
  currency,
  fx,
}) {
  const sourceCurrency = t.currency || "USD";

  const converted = convertCurrency(
    Number(t.amount),
    sourceCurrency,
    currency,
    fx,
  );

  const original =
    sourceCurrency !== currency
      ? ` · originally ${moneyText(t.amount, sourceCurrency)}`
      : "";

  return (
    <div className="recent-row">
      <CategoryIcon
        category={t.category}
        title={t.title}
        customCategories={customCategories}
      />
      <div className="recent-copy">
        <strong title={t.title}>{t.title}</strong>
        <span>
          {prettyDate(t.date)} · {t.type === "income" ? "Income" : t.category}
          {original}
        </span>
      </div>
      <b className={t.type}>
        <Money
          value={converted}
          currency={currency}
          sign={t.type === "income" ? "+" : "−"}
        />
      </b>
    </div>
  );
}
