import { createStore, combineReducers } from "redux";
import { counterReducer, increment } from "./counter.reducer";
import { todosReducer, addTodo } from "./todos.reducer";

const rootReducer = combineReducers({
  counter: counterReducer,
  todos: todosReducer,
});

const store = createStore(rootReducer);

store.subscribe(() => {
  console.log("Stato aggiornato:", store.getState());
});

store.dispatch(increment(2));
store.dispatch(addTodo({ id: 1, title: "Primo todo", completed: false }));

export default store;
