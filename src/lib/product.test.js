import { describe, expect, it } from "vitest";
import { categoryLabel, getDiscount, getMaxQty, toCard } from "./product";

describe("product helpers", () => {
  it("keeps only the card fields", () => {
    const card = toCard({ id: 1, title: "Phone", price: 10, description: "x" });
    expect(card).toEqual({ id: 1, title: "Phone", price: 10 });
  });

  it("works out the old price from the discount", () => {
    const discount = getDiscount({ price: 80, discountPercentage: 20 });
    expect(discount.percent).toBe(20);
    expect(discount.oldPrice).toBeCloseTo(100);
  });

  it("ignores tiny and missing discounts", () => {
    expect(getDiscount({ price: 80, discountPercentage: 3 })).toBeNull();
    expect(getDiscount({ price: 80 })).toBeNull();
  });

  it("limits the quantity by the stock when it is known", () => {
    expect(getMaxQty({ stock: 7 })).toBe(7);
    expect(getMaxQty({ stock: 0 })).toBe(0);
    expect(getMaxQty({})).toBe(Infinity);
  });

  it("turns a category address into a label", () => {
    expect(categoryLabel("home-decoration")).toBe("Home Decoration");
  });
});
