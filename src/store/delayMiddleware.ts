import type { RootState } from "./store";
import type { Middleware } from "redux";

export const delayMiddleware: Middleware<{}, RootState> =
  (_store) => (next) => (action) => {
    return setTimeout(() => {
      next(action);
    }, 1000);
  };
