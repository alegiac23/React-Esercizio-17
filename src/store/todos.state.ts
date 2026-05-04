import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Todo = {
  id: number;
  text: string;
};

// // Definiamo lo stato
// export const defaultState = [] as Todo[];

// // Definiamo le azioni
// export const ADD = "TODOS/ADD";
// export const REMOVE = "TODOS/REMOVE";
// export const EDIT = "TODOS/EDIT";
// export const SET = "TODOS/SET";

// // Definiamo gli Action Creators

// export function addTodo(todo: Todo) {
//   return {
//     type: ADD,
//     payload: todo,
//   };
// }

// export function removeTodo(id: number) {
//   return {
//     type: REMOVE,
//     payload: id,
//   };
// }

// export function editTodo({ id, text }: { id: number; text: string }) {
//   return {
//     type: EDIT,
//     payload: { id, text },
//   };
// }

// export function setTodos(todos: []) {
//   return {
//     type: SET,
//     payload: todos,
//   };
// }

// // Implementiamo il Reducer

// export function todosReducer(state = defaultState, action: any) {
//   switch (action.type) {
//     case ADD: {
//       return [...state, action.payload];
//     }

//     case REMOVE: {
//       return state.filter((todo) => todo.id !== action.payload);
//     }

//     case EDIT: {
//       return state.map((todo) => {
//         if (todo.id === action.payload.id) {
//           return {
//             id: todo.id,
//             text: action.payload.text,
//           };
//         }
//         return todo;
//       });
//     }

//     case SET: {
//       return [...action.payload];
//     }

//     default: {
//       return state;
//     }
//   }
// }

// Creiamo lo stato mediante Toolkit - createSlice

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
