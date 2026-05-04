import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Todo = {
  id: number;
  text: string;
  completed: string;
};

export const todoState = createSlice({
  name: "todos",
  initialState: [] as Todo[],
  reducers: {
    // add: (state, action: PayloadAction<Todo>) => [...state, action.payload],
    add: (state, action: PayloadAction<Todo>) => {
      state.push(action.payload);
    },

    remove: (state, action: PayloadAction<number>) =>
      state.filter((todo) => todo.id !== action.payload),

    // edit: (state, action: PayloadAction<Todo>) => {
    //   return state.map((todo) => {
    //     if (todo.id === action.payload.id) {
    //       return {
    //         id: todo.id,
    //         text: action.payload.text,
    //       };
    //     }

    //     return todo;
    //   });
    // },

    edit: (state, action: PayloadAction<Todo>) => {
      const todo = state.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },

    set: (_state, action: PayloadAction<Todo[]>) => action.payload,
  },
});

export const { add, remove, edit, set } = todoState.actions;
export default todoState.reducer;
