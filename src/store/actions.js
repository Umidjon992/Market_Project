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
};

// ---- Cart
// Adds `qty` pieces of a product (or increases the quantity if it is there)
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
