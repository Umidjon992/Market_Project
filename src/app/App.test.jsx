// @vitest-environment jsdom
// The site as a visitor sees it: real pages, real store, a fake API.
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";

const PRODUCTS = [
  {
    id: 1,
    title: "Test Phone",
    price: 100,
    thumbnail: "phone.png",
    category: "smartphones",
    rating: 4.5,
    discountPercentage: 20,
    stock: 2,
    brand: "Acme",
  },
  {
    id: 2,
    title: "Test Lamp",
    price: 30,
    thumbnail: "lamp.png",
    category: "home-decoration",
    rating: 4,
    stock: 5,
    brand: "Zeta",
  },
];

// Everything the store reads when it is created must be ready before it is
// imported: English interface and a logged-in user
localStorage.setItem(
  "settings",
  JSON.stringify({ lang: "en", theme: "light" }),
);
localStorage.setItem(
  "auth_user",
  JSON.stringify({ id: 1, username: "tester", firstName: "Test" }),
);

vi.stubGlobal(
  "fetch",
  vi.fn(async () => ({ ok: true, json: async () => ({ products: PRODUCTS }) })),
);
// jsdom does not scroll
window.scrollTo = vi.fn();
Element.prototype.scrollTo = vi.fn();

const { store } = await import("@/store");
const { logoutUser, clearCart, addCart } = await import("@/store/actions");
const { default: App } = await import("./App");

const WAIT = { timeout: 15000 };

const openSite = (path) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Provider store={store}>
        <App />
      </Provider>
    </MemoryRouter>,
  );

// The card (or cart line) that holds a product name
const cardOf = (title) => screen.getByText(title).closest("div");

afterEach(cleanup);

describe("shopping", () => {
  it("adds a product from the catalogue and places an order", async () => {
    openSite("/product");

    // Catalogue: the card shows the discount and adds to the cart
    await screen.findByText("Test Phone", {}, WAIT);
    const card = cardOf("Test Phone");
    expect(within(card).getByText("−20%")).toBeTruthy();

    const add = within(card).getByRole("button", { name: /add to cart/i });
    fireEvent.click(add);
    fireEvent.click(add);
    fireEvent.click(add); // only two in stock

    expect(store.getState().cart[0].qty).toBe(2);
    const inCart = within(card).getByRole("button", { name: /in cart: 2/i });
    expect(inCart.disabled).toBe(true);

    // Cart
    fireEvent.click(screen.getByRole("link", { name: /cart, items: 2/i }));
    await screen.findByText("Order Summary", {}, WAIT);
    expect(screen.getAllByText("$200.00")).toHaveLength(2); // line and total

    // Checkout: an empty form is not accepted
    fireEvent.click(screen.getByRole("link", { name: "Checkout" }));
    const place = await screen.findByRole(
      "button",
      { name: /place order/i },
      WAIT,
    );
    fireEvent.click(place);
    expect(screen.getByText("Enter a valid phone number")).toBeTruthy();
    expect(store.getState().orders).toHaveLength(0);

    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { name: "phone", value: "+1 555 123 4567" },
    });
    fireEvent.change(screen.getByLabelText(/city/i), {
      target: { name: "city", value: "Springfield" },
    });
    fireEvent.change(screen.getByLabelText(/^address/i), {
      target: { name: "address", value: "12 Main Street" },
    });
    fireEvent.click(place);

    await screen.findByText("Thank you, Test!", {}, WAIT);
    const [order] = store.getState().orders;
    expect(order.total).toBe("200.00");
    expect(order.username).toBe("tester");
    expect(store.getState().cart).toEqual([]);
  }, 60000);

  it("asks to confirm before emptying the cart", async () => {
    store.dispatch(addCart(PRODUCTS[1]));
    openSite("/cart");

    fireEvent.click(
      await screen.findByRole("button", { name: "Clear All" }, WAIT),
    );
    expect(store.getState().cart).toHaveLength(1); // nothing happened yet

    fireEvent.click(screen.getByRole("button", { name: "Empty the cart" }));
    expect(store.getState().cart).toEqual([]);
  }, 60000);

  it("sends a guest from checkout to the login page", async () => {
    store.dispatch(logoutUser());
    store.dispatch(clearCart());
    store.dispatch(addCart(PRODUCTS[1]));
    openSite("/checkout");

    await screen.findByText("Welcome back to FastExpress", {}, WAIT);
    expect(
      screen.getByText(/log in or register to place the order/i),
    ).toBeTruthy();
  }, 60000);
});
