import { KEYS, local } from "@/lib/storage";
import { ACTIONS } from "../actions";

// The logged-in user, or null
const initialState = local.get(KEYS.user);

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.login:
      return action.payload;

    case ACTIONS.logout:
      return null;

    default:
      return state;
  }
};
