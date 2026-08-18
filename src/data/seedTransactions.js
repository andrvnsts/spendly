const monthDate = (monthOffset, day) => {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");

  const maxDay =
    monthOffset === 0
      ? now.getDate()
      : new Date(year, date.getMonth() + 1, 0).getDate();

  const safeDay = Math.min(day, maxDay);

  return `${year}-${month}-${String(safeDay).padStart(2, "0")}`;
};

export const seedTransactions = [
  {
    id: "j1",
    title: "Salary",
    category: "Income",
    date: monthDate(-1, 5),
    amount: 3200,
    type: "income",
  },
  {
    id: "j2",
    title: "Freelance project",
    category: "Income",
    date: monthDate(-1, 16),
    amount: 850,
    type: "income",
  },
  {
    id: "j3",
    title: "Rent",
    category: "Housing",
    date: monthDate(-1, 1),
    amount: 930,
    type: "expense",
  },
  {
    id: "j4",
    title: "Groceries",
    category: "Food & Drinks",
    date: monthDate(-1, 7),
    amount: 126.4,
    type: "expense",
  },
  {
    id: "j5",
    title: "Weekend dinner",
    category: "Food & Drinks",
    date: monthDate(-1, 12),
    amount: 58.2,
    type: "expense",
  },
  {
    id: "j6",
    title: "Transport",
    category: "Transport",
    date: monthDate(-1, 19),
    amount: 44.8,
    type: "expense",
  },
  {
    id: "j7",
    title: "Shopping",
    category: "Shopping",
    date: monthDate(-1, 24),
    amount: 185.6,
    type: "expense",
  },
  {
    id: "j8",
    title: "Spotify",
    category: "Subscriptions",
    date: monthDate(-1, 28),
    amount: 9.99,
    type: "expense",
  },
  {
    id: "a1",
    title: "Salary",
    category: "Income",
    date: monthDate(0, 5),
    amount: 3200,
    type: "income",
  },
  {
    id: "a2",
    title: "Freelance project",
    category: "Income",
    date: monthDate(0, 2),
    amount: 2500,
    type: "income",
  },
  {
    id: "a3",
    title: "Tax refund",
    category: "Income",
    date: monthDate(0, 1),
    amount: 1530,
    type: "income",
  },
  {
    id: "a4",
    title: "Housing",
    category: "Housing",
    date: monthDate(0, 1),
    amount: 458.65,
    type: "expense",
  },
  {
    id: "a5",
    title: "Monthly groceries",
    category: "Food & Drinks",
    date: monthDate(0, 2),
    amount: 161.0,
    type: "expense",
  },
  {
    id: "a6",
    title: "Coffee Shop",
    category: "Food & Drinks",
    date: monthDate(0, 3),
    amount: 4.75,
    type: "expense",
  },
  {
    id: "a7",
    title: "Transport",
    category: "Transport",
    date: monthDate(0, 4),
    amount: 15.6,
    type: "expense",
  },
  {
    id: "a8",
    title: "Spotify",
    category: "Subscriptions",
    date: monthDate(0, 7),
    amount: 9.99,
    type: "expense",
  },
  {
    id: "a9",
    title: "Groceries",
    category: "Food & Drinks",
    date: monthDate(0, 8),
    amount: 68.45,
    type: "expense",
  },
];
