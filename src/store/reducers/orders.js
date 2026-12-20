import { KEYS, local } from "@/lib/storage";
import { ACTIONS } from "../actions";

// Orders placed in this browser, newest first
const initialState = local.getList(KEYS.orders);

export const ordersReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTIONS.orderAdd:
      return [action.payload, ...state];

    default:
      return state;
  }
};
