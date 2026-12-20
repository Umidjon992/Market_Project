export const addCart = (product, qty = 1) => {
  return {
    type: "ADDITEM",
    payload: product,
    qty,
  };
};

export const deleteCart = (product) => {
  return {
    type: "DELETEITEM",
    payload: product,
  };
};

export const loginUser = (user) => {
  return {
    type: "LOGIN",
    payload: user,
  };
};

export const logoutUser = () => {
  return {
    type: "LOGOUT",
  };
};

export const addOrder = (order) => {
  return {
    type: "ADD_ORDER",
    payload: order,
  };
};

export const toggleFavorite = (product) => {
  return {
    type: "TOGGLE_FAVORITE",
    payload: product,
  };
};

export const removeCart = (product) => {
  return {
    type: "REMOVEITEM",
    payload: product,
  };
};

export const clearCart = () => {
  return {
    type: "CLEAR_CART",
  };
};
