export const FAVORITES_STORAGE_KEY = "favorites";

const loadFavorites = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const initialState = loadFavorites();

export const favoritesReducer = (state = initialState, action) => {
  switch (action.type) {
    case "TOGGLE_FAVORITE": {
      const { id, title, price, thumbnail, rating } = action.payload;
      if (state.some((x) => x.id === id)) {
        return state.filter((x) => x.id !== id);
      }
      // keep only what a product card needs
      return [...state, { id, title, price, thumbnail, rating }];
    }

    default:
      return state;
  }
};
