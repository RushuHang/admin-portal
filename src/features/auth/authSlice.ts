import { createSlice } from "@reduxjs/toolkit";

type AuthState = { token: string | null };

const initialState: AuthState = { token: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      state.token = action.payload; // payload is the token string
    },
    logout(state) {
      state.token = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;

// selectors
export const selectAuth = (state: any) => state.auth as AuthState;
export const selectIsAuthed = (state: any) => !!(state.auth as AuthState).token;
