import { KEYS, local } from "@/lib/storage";
import { toCard } from "@/lib/product";
import { ACTIONS } from "../actions";

const MAX_RECENT = 8;

// Products whose pages were opened, the latest first
const initialState = local.getList(KEYS.recent);

export const recentReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.productView: {
      const product = action.payload;
      if (state[0]?.id === product.id) return state;
      return [
        toCard(product),
        ...state.filter((item) => item.id !== product.id),
      ].slice(0, MAX_RECENT);
    }

    default:
      return state;
  }
};
