import { combineReducers, createStore } from "redux";
import {
  counterReducer /* decrement, increment, reset */,
} from "../ReduxCounter";
import { todosReducer } from "../TodosRedux";

// Sopra Ok

// import { counterReducer } from "./counter.state";
// import { todosReducer } from "./todos.state";
// import { counterState } from "./counter.state";
// import { todoState } from "./todos.state";
// import { configureStore, combineReducers } from "@reduxjs/toolkit";
// import { identityMiddleware } from "./identity.middleware";
// import { loggingMiddleware } from "./logging.middleware";
// import { usersState } from "./users.state";

// Creazione Store
// Punto 2 Ok
export const store = createStore(counterReducer);
// store.dispatch(increment(1));
// store.dispatch(increment(1));
// store.dispatch(increment(1));
// store.dispatch(decrement(1));
// store.dispatch(reset());

// Punto 4 Ok
const rootReducer = combineReducers({
  counter: counterReducer,
  todos: todosReducer,
});

// Parte 5 Ok
store.subscribe(() => {
  console.log("Stato aggiornato:", store.getState());
});

// const rootReducer = combineReducers({
//   counter: counterState.reducer,
//   todos: todoState.reducer,
//   users: usersState.reducer,
// });

// Middleware
export type RootState = ReturnType<typeof rootReducer>;

// export const store = configureStore({
//   reducer: rootReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(/*identityMiddleware*/ loggingMiddleware),
// });

export type AppDispatch = typeof store.dispatch;
