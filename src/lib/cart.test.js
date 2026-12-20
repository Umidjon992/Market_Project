import { describe, expect, it } from "vitest";
import { formatPrice, getCartCount, getCartTotal } from "./cart";

const items = [
  { price: 10, qty: 2 },
  { price: 0.99, qty: 3 },
];

describe("cart helpers", () => {
  it("counts pieces, not lines", () => {
    expect(getCartCount(items)).toBe(5);
    expect(getCartCount([])).toBe(0);
  });

  it("sums price times quantity", () => {
    expect(getCartTotal(items)).toBeCloseTo(22.97);
  });

  it("formats a price with two decimals", () => {
    expect(formatPrice(12.5)).toBe("$12.50");
    expect(formatPrice("200.00")).toBe("$200.00");
  });
});
