export const addCart = (product) => {
  return {
    type: "ADDITEM",
    payload: product,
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

export const clearCart = () => {
  return {
    type: "CLEAR_CART",
  };
};
