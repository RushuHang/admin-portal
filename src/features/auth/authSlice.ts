// src/features/auth/authSlice.ts

import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type AuthState = {
  token: string | null;
  remember?: boolean; // controls where we persist
};

const initialState: AuthState = {
  token: null,
  remember: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{ token: string; remember?: boolean }>
    ) => {
      state.token = action.payload.token;
      state.remember = !!action.payload.remember;
    },
    logout: (state) => {
      state.token = null;
      state.remember = false;
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;