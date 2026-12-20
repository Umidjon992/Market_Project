import { describe, expect, it } from "vitest";
import { cartReducer } from "./cart";
import { favoritesReducer } from "./favorites";
import { ordersReducer } from "./orders";
import { authReducer } from "./auth";
import {
  addCart,
  addOrder,
  clearCart,
  deleteCart,
  loginUser,
  logoutUser,
  removeCart,
  toggleFavorite,
} from "../actions";

const phone = { id: 1, title: "Phone", price: 100, thumbnail: "p.png" };
const laptop = { id: 2, title: "Laptop", price: 900, thumbnail: "l.png" };

describe("cartReducer", () => {
  it("adds a new product with quantity 1", () => {
    expect(cartReducer([], addCart(phone))).toEqual([{ ...phone, qty: 1 }]);
  });

  it("increases the quantity of a product already in the cart", () => {
    const state = cartReducer([{ ...phone, qty: 1 }], addCart(phone));
    expect(state).toEqual([{ ...phone, qty: 2 }]);
  });

  it("adds several pieces at once", () => {
    const state = cartReducer([{ ...phone, qty: 1 }], addCart(phone, 3));
    expect(state[0].qty).toBe(4);
    expect(cartReducer([], addCart(laptop, 2))[0].qty).toBe(2);
  });

  it("decreases the quantity and removes the line at zero", () => {
    const two = [{ ...phone, qty: 2 }];
    const one = cartReducer(two, deleteCart(phone));
    expect(one[0].qty).toBe(1);
    expect(cartReducer(one, deleteCart(phone))).toEqual([]);
  });

  it("ignores decreasing a product that is not in the cart", () => {
    const state = [{ ...phone, qty: 1 }];
    expect(cartReducer(state, deleteCart(laptop))).toBe(state);
  });

  it("removes a whole line regardless of quantity", () => {
    const state = [
      { ...phone, qty: 5 },
      { ...laptop, qty: 1 },
    ];
    expect(cartReducer(state, removeCart(phone))).toEqual([
      { ...laptop, qty: 1 },
    ]);
  });

  it("clears the cart", () => {
    expect(cartReducer([{ ...phone, qty: 3 }], clearCart())).toEqual([]);
  });

  it("does not mutate the previous state", () => {
    const state = [{ ...phone, qty: 1 }];
    cartReducer(state, addCart(phone));
    expect(state[0].qty).toBe(1);
  });
});

describe("favoritesReducer", () => {
  it("adds a product, keeping only the card fields", () => {
    const state = favoritesReducer(
      [],
      toggleFavorite({ ...phone, rating: 4.5, description: "long text" }),
    );
    expect(state).toEqual([{ ...phone, rating: 4.5 }]);
  });

  it("removes a product that is already a favorite", () => {
    const state = favoritesReducer([phone, laptop], toggleFavorite(phone));
    expect(state).toEqual([laptop]);
  });
});

describe("ordersReducer", () => {
  it("puts the newest order first", () => {
    const first = { number: "FE-1" };
    const second = { number: "FE-2" };
    const state = ordersReducer(
      ordersReducer([], addOrder(first)),
      addOrder(second),
    );
    expect(state.map((o) => o.number)).toEqual(["FE-2", "FE-1"]);
  });
});

describe("authReducer", () => {
  const user = { id: 1, username: "emily", firstName: "Emily" };

  it("stores the user on login and clears it on logout", () => {
    const loggedIn = authReducer(null, loginUser(user));
    expect(loggedIn).toEqual(user);
    expect(authReducer(loggedIn, logoutUser())).toBeNull();
  });
});
