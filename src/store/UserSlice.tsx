import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch } from "./store";

export type User = {
  id: number;
  name: string;
  login: string;
};

type UserState = {
  users: User[];
  loading: boolean;
  error: string | null;
};

const initialState: UserState = {
  users: [] as User[],
  loading: false,
  error: null,
};

export const usersState = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },

    removeUsers: (state, action: PayloadAction<number>) => {
      state.users = state.users.filter((user) => user.id !== action.payload);
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { addUser, removeUsers, setLoading, setError } =
  usersState.actions;

export default usersState.reducer;

// Action Creators che restituisce un Thunk
export const getUsers = (username: string) => async (dispatch: AppDispatch) => {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error();

    const data = await response.json();
    dispatch(
      addUser({
        id: data.id,
        name: data.name || data.login,
        login: data.login,
      }),
    );
  } catch (error: any) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoading(false));
  }
};
