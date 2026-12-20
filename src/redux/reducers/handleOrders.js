export const ORDERS_STORAGE_KEY = "orders";

const loadOrders = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const initialState = loadOrders();

export const ordersReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_ORDER":
      // newest first
      return [action.payload, ...state];

    default:
      return state;
  }
};
