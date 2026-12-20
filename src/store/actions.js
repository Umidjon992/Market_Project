// Action types: one list, so a reducer and its action cannot drift apart
export const ACTIONS = {
  cartAdd: "ADDITEM",
  cartDecrease: "DELETEITEM",
  cartRemove: "REMOVEITEM",
  cartClear: "CLEAR_CART",
  login: "LOGIN",
  logout: "LOGOUT",
  orderAdd: "ADD_ORDER",
  favoriteToggle: "TOGGLE_FAVORITE",
  productView: "VIEW_PRODUCT",
  languageSet: "SET_LANGUAGE",
  themeSet: "SET_THEME",
  sync: "SYNC_FROM_OTHER_TAB",
};

// ---- Cart
// Adds `qty` pieces of a product (or increases the quantity if it is there).
// The quantity never goes above the stock of the product.
export const addCart = (product, qty = 1) => ({
  type: ACTIONS.cartAdd,
  payload: product,
  qty,
});

// Takes one piece away; the line disappears at zero
export const deleteCart = (product) => ({
  type: ACTIONS.cartDecrease,
  payload: product,
});

// Removes the whole line, whatever its quantity
export const removeCart = (product) => ({
  type: ACTIONS.cartRemove,
  payload: product,
});

export const clearCart = () => ({ type: ACTIONS.cartClear });

// ---- User
export const loginUser = (user) => ({ type: ACTIONS.login, payload: user });

export const logoutUser = () => ({ type: ACTIONS.logout });

// ---- Orders
export const addOrder = (order) => ({ type: ACTIONS.orderAdd, payload: order });

// ---- Favorites
export const toggleFavorite = (product) => ({
  type: ACTIONS.favoriteToggle,
  payload: product,
});

// ---- Recently viewed
export const viewProduct = (product) => ({
  type: ACTIONS.productView,
  payload: product,
});

// ---- Settings
export const setLanguage = (lang) => ({
  type: ACTIONS.languageSet,
  payload: lang,
});

export const setTheme = (theme) => ({ type: ACTIONS.themeSet, payload: theme });

// ---- Another tab of the site changed a saved part of the state
export const syncSlice = (slice, value) => ({
  type: ACTIONS.sync,
  slice,
  value,
});
