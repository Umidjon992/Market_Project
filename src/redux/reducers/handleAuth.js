const STORAGE_KEY = "auth_user";

const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const initialState = loadUser() || null;

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "LOGIN":
      localStorage.setItem(STORAGE_KEY, JSON.stringify(action.payload));
      return action.payload;

    case "LOGOUT":
      localStorage.removeItem(STORAGE_KEY);
      return null;

    default:
      return state;
  }
};
