import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Money from "./Money";

describe("Money", () => {
  it("renders USD before the amount", () => {
    render(<Money value={1234.5} currency="USD" />);
    expect(screen.getByText("$1,234.50")).toBeInTheDocument();
  });

  it("renders BYN as Br after the amount", () => {
    render(<Money value={1234.5} currency="BYN" />);
    expect(screen.getByText(/1,234\.50/)).toHaveTextContent("1,234.50Br");
  });

  it("uses a custom positive sign when requested", () => {
    render(<Money value={75} currency="EUR" sign="+" />);
    expect(screen.getByText("+€75.00")).toBeInTheDocument();
  });

  it("uses a minus sign for negative values", () => {
    render(<Money value={-75} currency="EUR" sign="+" />);
    expect(screen.getByText("−€75.00")).toBeInTheDocument();
  });
});
