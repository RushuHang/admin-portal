import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: { auth: authReducer },
});

// optional (just for IDE hints — safe to delete if you want)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
