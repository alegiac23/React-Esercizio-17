import { createAsyncThunk } from "@reduxjs/toolkit";
import { addUser } from "./users.slice";

export const fetchUser = createAsyncThunk(
  "users/fetchUser",
  async (username: string, { dispatch, rejectWithValue }) => {
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) throw new Error("Utente non trovato");
      const data = await response.json();
      dispatch(
        addUser({
          id: data.id,
          name: data.name || data.login,
          login: data.login,
        }),
      );
      return data;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);
