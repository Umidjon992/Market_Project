import { configureStore } from "@reduxjs/toolkit";
import { KEYS, local } from "@/lib/storage";
import { authReducer } from "./reducers/auth";
import { cartReducer } from "./reducers/cart";
import { favoritesReducer } from "./reducers/favorites";
import { ordersReducer } from "./reducers/orders";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
    orders: ordersReducer,
  },
});

// Everything below is saved in the browser, so it survives a page reload.
// A reducer reads its saved value back as its initial state.
const persisted = [
  { key: KEYS.user, select: (state) => state.auth },
  { key: KEYS.cart, select: (state) => state.cart },
  { key: KEYS.favorites, select: (state) => state.favorites },
  { key: KEYS.orders, select: (state) => state.orders },
];

const lastSaved = persisted.map((item) => item.select(store.getState()));

store.subscribe(() => {
  const state = store.getState();

  persisted.forEach((item, index) => {
    const value = item.select(state);
    if (value === lastSaved[index]) return; // this part did not change
    lastSaved[index] = value;

    if (value === null) local.remove(item.key);
    else local.set(item.key, value);
  });
});
