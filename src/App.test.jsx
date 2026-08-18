import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { STORAGE_KEYS } from "./constants/spendlyConstants";
import { todayMonth } from "./utils/dateUtils";

const transactionForCurrentMonth = (overrides = {}) => ({
  id: "test-transaction",
  title: "Test transaction",
  category: "Food & Drinks",
  date: `${todayMonth}-05`,
  amount: 25,
  currency: "USD",
  type: "expense",
  ...overrides,
});

describe("Spendly application", () => {
  it("renders the overview with the two monthly summary cards", () => {
    window.localStorage.setItem(STORAGE_KEYS.transactions, "[]");
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /overview$/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("Income this month")).toBeInTheDocument();
    expect(screen.getByText("Spent this month")).toBeInTheDocument();
  });

  it("opens the transaction form and validates required fields", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(STORAGE_KEYS.transactions, "[]");
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Add transaction" }));
    const dialog = screen.getByRole("dialog", { name: "Add transaction" });
    await user.click(
      within(dialog).getByRole("button", { name: "Add transaction" }),
    );

    expect(
      within(dialog).getByText("Enter a transaction title."),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("Enter an amount.")).toBeInTheDocument();
  });

  it("adds an expense and shows it in Transactions", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(STORAGE_KEYS.transactions, "[]");
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Add transaction" }));
    const dialog = screen.getByRole("dialog", { name: "Add transaction" });
    await user.type(
      within(dialog).getByPlaceholderText("e.g. Groceries"),
      "Portfolio coffee",
    );
    await user.type(within(dialog).getByPlaceholderText("0.00"), "12,50");
    await user.click(
      within(dialog).getByRole("button", { name: "Add transaction" }),
    );

    expect(screen.getByText("Transaction added")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Transactions" }));
    expect(screen.getByText("Portfolio coffee")).toBeInTheDocument();
  });

  it("filters transactions by search text", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify([
        transactionForCurrentMonth({
          id: "spotify",
          title: "Spotify",
          category: "Subscriptions",
          amount: 9.99,
        }),
        transactionForCurrentMonth({
          id: "coffee",
          title: "Coffee Shop",
          amount: 4.75,
        }),
      ]),
    );
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Transactions" }));
    const search = screen.getByPlaceholderText("Search transactions");
    await user.type(search, "Spotify");

    expect(screen.getByText("Spotify")).toBeInTheDocument();
    expect(screen.queryByText("Coffee Shop")).not.toBeInTheDocument();
  });

  it("switches to the dark theme and persists it", async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(STORAGE_KEYS.transactions, "[]");
    render(<App />);

    await user.click(
      screen.getByRole("button", { name: "Switch to dark theme" }),
    );

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem(STORAGE_KEYS.theme)).toBe("dark");
  });
});
