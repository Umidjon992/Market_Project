import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { KEYS, local } from "@/lib/storage";
import { ACTIONS, syncSlice } from "./actions";
import { authReducer } from "./reducers/auth";
import { cartReducer } from "./reducers/cart";
import { favoritesReducer } from "./reducers/favorites";
import { ordersReducer } from "./reducers/orders";
import { recentReducer } from "./reducers/recent";
import { settingsReducer } from "./reducers/settings";

const slices = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  favorites: favoritesReducer,
  orders: ordersReducer,
  recent: recentReducer,
  settings: settingsReducer,
});

// "sync" replaces one part of the state with what another tab has saved
const rootReducer = (state, action) =>
  action.type === ACTIONS.sync
    ? { ...state, [action.slice]: action.value }
    : slices(state, action);

export const store = configureStore({ reducer: rootReducer });

// Everything below is saved in the browser, so it survives a page reload.
// A reducer reads its saved value back as its initial state.
// `empty` is the value of a part whose key was removed from the storage.
const persisted = [
  { slice: "auth", key: KEYS.user, empty: null },
  { slice: "cart", key: KEYS.cart, empty: [] },
  { slice: "favorites", key: KEYS.favorites, empty: [] },
  { slice: "orders", key: KEYS.orders, empty: [] },
  { slice: "recent", key: KEYS.recent, empty: [] },
  { slice: "settings", key: KEYS.settings },
];

const lastSaved = persisted.map((item) => store.getState()[item.slice]);

store.subscribe(() => {
  const state = store.getState();

  persisted.forEach((item, index) => {
    const value = state[item.slice];
    if (value === lastSaved[index]) return; // this part did not change
    lastSaved[index] = value;

    if (value === null) local.remove(item.key);
    else local.set(item.key, value);
  });
});

// Another tab of the site changed the cart, favorites, user...: follow it,
// so two open tabs always show the same thing
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    const index = persisted.findIndex((item) => item.key === event.key);
    if (index === -1) return;

    const item = persisted[index];
    const value = local.get(item.key, item.empty);
    if (value === undefined) return; // settings removed: keep the current ones

    lastSaved[index] = value; // already in the storage, no need to save again
    store.dispatch(syncSlice(item.slice, value));
  });
}
