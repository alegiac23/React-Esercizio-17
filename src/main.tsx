import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App.tsx";
import { QueryClient, QueryClientProvider } from "react-query";
import { Provider } from "react-redux";
import { store } from "./store/store.ts";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);

// import { decrement, increment, reset } from "./store/counter.state";

// import { counterState } from "./store/counter.state";
// import { store } from "./store/store";
// // import { addTodo, editTodo, removeTodo } from "./store/todos.state";
// import { todoState, type Todo } from "./store/todos.state";
// import { getUsers } from "./store/users.state";

// // Thunk Middleware
// function createDelayedTodo(todo: Todo, delay: number = 2500) {
//   return function (dispatch: any, getState: any) {
//     setTimeout(() => {
//       dispatch(todoState.actions.add(todo));
//     }, delay);
//   };
// }

// console.log(store.getState());

// store.subscribe(() => {
//   console.log(store.getState());
// });

// store.dispatch(createDelayedTodo({ id: 999, text: "Imparare i Thunk" }));

// // store.dispatch(addTodo({ id: 1, text: "Fare la spesa" }));
// store.dispatch(todoState.actions.add({ id: 1, text: "Fare la spesa" }));

// // store.dispatch(increment(1));
// // store.dispatch(increment(1));
// // store.dispatch(increment(1));
// // store.dispatch(decrement(1));

// store.dispatch(counterState.actions.increment(1));
// store.dispatch(counterState.actions.increment(1));
// store.dispatch(counterState.actions.increment(1));
// store.dispatch(counterState.actions.decrement(1));

// // store.dispatch(removeTodo(1));
// store.dispatch(todoState.actions.remove(1));
// // store.dispatch(addTodo({ id: 2, text: "Andare al cinema" }));
// store.dispatch(todoState.actions.add({ id: 2, text: "Andare al cinema" }));
// // store.dispatch(editTodo({ id: 2, text: "Andare al pub" }));
// store.dispatch(todoState.actions.edit({ id: 2, text: "Andare al pub" }));

// // store.dispatch(reset());
// store.dispatch(counterState.actions.reset());

// store.dispatch(getUsers());

// // createRoot(document.getElementById('root')!).render(
// //   <StrictMode>
// //     <App />
// //   </StrictMode>,
// // )
