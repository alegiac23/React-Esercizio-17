import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./store/CounterSlice";
import type { RootState } from "./store/store";

export const ReduxCounter = () => {
  const count = useSelector((state: RootState) => state.counter);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Contatore Redux: {count}</h2>
      <button onClick={() => dispatch(increment(1))}>Incrementa</button>
      <button onClick={() => dispatch(decrement(1))}>Decrementa</button>
      <button onClick={() => dispatch(reset(0))}>Reset</button>
    </div>
  );
};

export default ReduxCounter;
