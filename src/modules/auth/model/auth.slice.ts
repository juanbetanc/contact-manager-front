// src/modules/auth/model/auth.slice.ts

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  accessToken: string | null;
  user: {
    id: number;
    username: string;
    email?: string;
  } | null;
};

const initialState: AuthState = {
  accessToken: localStorage.getItem('token'), // ✅ leer al iniciar
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ accessToken: string; user: AuthState["user"] }>) => {
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
      localStorage.setItem('token', action.payload.accessToken); // ✅ guardar
    },
    logout: (state) => {
      state.accessToken = null;
      state.user = null;
      localStorage.removeItem('token'); // ✅ limpiar
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;