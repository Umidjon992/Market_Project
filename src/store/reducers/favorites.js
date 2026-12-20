import { KEYS, local } from "@/lib/storage";
import { ACTIONS } from "../actions";

// Favorite products, in the order they were added
const initialState = local.getList(KEYS.favorites);

export const favoritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.favoriteToggle: {
      const { id, title, price, thumbnail, rating } = action.payload;
      if (state.some((item) => item.id === id)) {
        return state.filter((item) => item.id !== id);
      }
      // keep only what a product card needs
      return [...state, { id, title, price, thumbnail, rating }];
    }

    default:
      return state;
  }
};
