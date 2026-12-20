import { KEYS, local } from "@/lib/storage";
import { getMaxQty } from "@/lib/product";
import { ACTIONS } from "../actions";

// The cart: a list of products, each with its quantity `qty`
const initialState = local.getList(KEYS.cart);

export const cartReducer = (state = initialState, action) => {
  const product = action.payload;

  switch (action.type) {
    case ACTIONS.cartAdd: {
      const amount = action.qty > 0 ? action.qty : 1;
      const existing = state.find((item) => item.id === product.id);
      // Never more than there is in stock
      const max = getMaxQty({ ...existing, ...product });

      if (existing) {
        const qty = Math.min(existing.qty + amount, max);
        if (qty === existing.qty) return state;
        return state.map((item) =>
          item.id === product.id ? { ...item, qty } : item,
        );
      }
      if (max === 0) return state;
      return [...state, { ...product, qty: Math.min(amount, max) }];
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
