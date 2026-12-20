import { configureStore } from "@reduxjs/toolkit";
import { cartReducer, CART_STORAGE_KEY } from "../redux/reducers/handleCart";
import { authReducer } from "../redux/reducers/handleAuth";
import {
  ordersReducer,
  ORDERS_STORAGE_KEY,
} from "../redux/reducers/handleOrders";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer,
  },
});

// Keep the cart and the order history after a page reload
const persisted = [
  { key: CART_STORAGE_KEY, select: (state) => state.cart },
  { key: ORDERS_STORAGE_KEY, select: (state) => state.orders },
];
const lastSaved = persisted.map((p) => p.select(store.getState()));

store.subscribe(() => {
  const state = store.getState();
  persisted.forEach((p, i) => {
    const value = p.select(state);
    if (value === lastSaved[i]) return;
    lastSaved[i] = value;
    try {
      localStorage.setItem(p.key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  });
});
