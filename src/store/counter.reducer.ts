// Action Types
export const INCREMENT = "INCREMENT";
export const DECREMENT = "DECREMENT";
export const RESET = "RESET";

// Action Creators
export const increment = (amount = 1) => ({ type: INCREMENT, payload: amount });
export const decrement = (amount = 1) => ({ type: DECREMENT, payload: amount });
export const reset = () => ({ type: RESET });

// Reducer
export const initialCounterState = 0;

export function counterReducer(state = initialCounterState, action) {
  switch (action.type) {
    case INCREMENT:
      return state + action.payload;
    case DECREMENT:
      return state - action.payload;
    case RESET:
      return 0;
    default:
      return state;
  }
}
