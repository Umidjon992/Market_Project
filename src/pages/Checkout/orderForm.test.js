import { describe, expect, it } from "vitest";
import { buildOrder, getInitialForm, validate } from "./orderForm";

const filled = {
  name: "Test User",
  phone: "+1 555 123 4567",
  city: "Springfield",
  address: "12 Main Street",
  comment: "",
  payment: "card",
};

describe("orderForm", () => {
  it("starts with the name of the logged-in user", () => {
    expect(getInitialForm({ firstName: "Emily", lastName: "Stone" }).name).toBe(
      "Emily Stone",
    );
    expect(getInitialForm(null).name).toBe("");
  });

  it("accepts a correctly filled form", () => {
    expect(validate(filled)).toEqual({});
  });

  it("reports every field that is wrong", () => {
    const errors = validate({
      ...filled,
      name: " ",
      phone: "abc",
      city: "",
      address: "x",
    });
    expect(Object.keys(errors).sort()).toEqual([
      "address",
      "city",
      "name",
      "phone",
    ]);
  });

  it("builds an order from the form and the cart", () => {
    const order = buildOrder({
      form: { ...filled, name: "  Test User  " },
      items: [
        {
          id: 1,
          title: "Phone",
          price: 100,
          qty: 2,
          thumbnail: "p.png",
          description: "long",
        },
      ],
      total: 200,
      user: { username: "emily" },
      now: new Date("2026-01-02T03:04:05Z"),
    });

    expect(order.number).toMatch(/^FE-\d{6}$/);
    expect(order.date).toBe("2026-01-02T03:04:05.000Z");
    expect(order.username).toBe("emily");
    expect(order.name).toBe("Test User");
    expect(order.total).toBe("200.00");
    expect(order.payment).toBe("Card on delivery");
    expect(order.items).toEqual([
      { id: 1, title: "Phone", price: 100, qty: 2, thumbnail: "p.png" },
    ]);
  });

  it("keeps a guest order without a username", () => {
    const order = buildOrder({ form: filled, items: [], total: 0, user: null });
    expect(order.username).toBeNull();
  });
});
