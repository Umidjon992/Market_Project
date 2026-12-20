export const CART_STORAGE_KEY = "cart_items";

const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};

const initialState = loadCart();

export const cartReducer = (state = initialState, action) => {
  const product = action.payload;

  switch (action.type) {
    case "ADDITEM": {
      const amount = action.qty > 0 ? action.qty : 1;
      const exist = state.find((x) => x.id === product.id);
      if (exist) {
        return state.map((x) =>
          x.id === product.id ? { ...x, qty: x.qty + amount } : x
        );
      }
      return [...state, { ...product, qty: amount }];
    }

    case "DELETEITEM": {
      const existProd = state.find((x) => x.id === product.id);
      if (!existProd) return state;

      if (existProd.qty === 1) {
        return state.filter((x) => x.id !== existProd.id);
      }
      return state.map((x) =>
        x.id === product.id ? { ...x, qty: x.qty - 1 } : x
      );
    }

    case "REMOVEITEM":
      return state.filter((x) => x.id !== product.id);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
};
