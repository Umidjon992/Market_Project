import { KEYS, local } from "@/lib/storage";
import { toCard } from "@/lib/product";
import { ACTIONS } from "../actions";

// Favorite products, in the order they were added
const initialState = local.getList(KEYS.favorites);

export const favoritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.favoriteToggle: {
      const { id } = action.payload;
      if (state.some((item) => item.id === id)) {
        return state.filter((item) => item.id !== id);
      }
      // keep only what a product card needs
      return [...state, toCard(action.payload)];
    }

    default:
      return state;
  }
};
