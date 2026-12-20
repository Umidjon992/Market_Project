import { configureStore } from "@reduxjs/toolkit";
import { cartReducer, CART_STORAGE_KEY } from "../redux/reducers/handleCart";
import { authReducer } from "../redux/reducers/handleAuth";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

// Keep the cart after a page reload
let savedCart = store.getState().cart;
store.subscribe(() => {
  const cart = store.getState().cart;
  if (cart === savedCart) return;
  savedCart = cart;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.log(error);
  }
});
