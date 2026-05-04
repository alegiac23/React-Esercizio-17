import type { Middleware } from "redux";
import type { RootState } from "./store";

export const identityMiddleware: Middleware<{}, RootState> =
  (store) => (next) => (action) => {
    next(action);
    console.log(store);
  };
