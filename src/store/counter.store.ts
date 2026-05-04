import { createStore } from "redux";
import { counterReducer, increment } from "./counter.reducer";

const store = createStore(counterReducer);

console.log("Stato iniziale:", store.getState());

store.dispatch(increment(5));
console.log("Dopo INCREMENT:", store.getState());

export default store;
