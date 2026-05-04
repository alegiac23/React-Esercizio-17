import type { Middleware } from "redux";
import type { RootState } from "./store";

export const loggingMiddleware: Middleware<{}, RootState> =
  (store) => (next) => (action) => {
    console.log("Azione ricevuta:", action);
    const result = next(action);
    console.log("Nuovo stato:", store.getState());
    return result;
  };
