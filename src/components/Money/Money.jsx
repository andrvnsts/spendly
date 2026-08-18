import { currencyMeta, formatAmount } from "../../utils/currencyUtils";
import "./Money.css";

export default function Money({ value, currency = "USD", sign = "" }) {
  const numeric = Number(value) || 0;
  const meta = currencyMeta(currency);
  const actualSign = numeric < 0 ? "−" : sign;
  const amount = formatAmount(numeric);

  if (meta.placement === "suffix") {
    return (
      <span className="money-value">
        {actualSign}
        {amount}
        <span className="money-suffix">{meta.symbol}</span>
      </span>
    );
  }

  return (
    <span className="money-value">
      {actualSign}
      {meta.symbol}
      {amount}
    </span>
  );
}
