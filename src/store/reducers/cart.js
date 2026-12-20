import { KEYS, local } from "@/lib/storage";
import { ACTIONS } from "../actions";

// The cart: a list of products, each with its quantity `qty`
const initialState = local.getList(KEYS.cart);

export const cartReducer = (state = initialState, action) => {
  const product = action.payload;

  switch (action.type) {
    case ACTIONS.cartAdd: {
      const amount = action.qty > 0 ? action.qty : 1;
      const inCart = state.some((item) => item.id === product.id);
      if (inCart) {
        return state.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + amount } : item,
        );
      }
      return [...state, { ...product, qty: amount }];
    }

    case ACTIONS.cartDecrease: {
      const existing = state.find((item) => item.id === product.id);
      if (!existing) return state;

      if (existing.qty === 1) {
        return state.filter((item) => item.id !== product.id);
      }
      return state.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty - 1 } : item,
      );
    }

    case ACTIONS.cartRemove:
      return state.filter((item) => item.id !== product.id);

    case ACTIONS.cartClear:
      return [];

    default:
      return state;
  }
};
