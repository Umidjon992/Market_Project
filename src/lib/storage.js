// Safe wrappers around the browser storages. They never throw: storage can
// be full, blocked, missing (in tests) or hold something that is not JSON.

const wrap = (getStorage) => {
  const get = (key, fallback = null) => {
    try {
      return JSON.parse(getStorage().getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  };

  const set = (key, value) => {
    try {
      getStorage().setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const remove = (key) => {
    try {
      getStorage().removeItem(key);
    } catch (error) {
      console.log(error);
    }
  };

  // For lists: anything that is not an array counts as empty
  const getList = (key) => {
    const value = get(key, []);
    return Array.isArray(value) ? value : [];
  };

  return { get, set, remove, getList };
};

// Kept after the browser is closed: cart, orders, favorites, the user,
// recently viewed products, settings and the accounts registered here
export const local = wrap(() => window.localStorage);

// Kept for this tab only: scroll positions, "Show more" progress
export const session = wrap(() => window.sessionStorage);

// Every key the app stores, in one place
export const KEYS = {
  user: "auth_user",
  cart: "cart_items",
  orders: "orders",
  favorites: "favorites",
  recent: "recently_viewed",
  settings: "settings",
  users: "registered_users",
  scroll: (historyKey) => `scroll:${historyKey}`,
  catalogVisible: (historyKey) => `catalogue-visible:${historyKey}`,
};
