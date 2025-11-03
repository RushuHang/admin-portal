// src/app/store.ts

import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import authReducer, { loginSuccess, logout } from "../features/auth/authSlice";
import { loadAuth, saveAuth, clearAuth } from "../lib/storage";
import { sessionApi } from "./services/sessionApi";

// 1) Rehydrate from storage at boot
const preloaded = loadAuth();

const listenerMiddleware = createListenerMiddleware();

// 2) Keep storage in sync whenever auth changes
listenerMiddleware.startListening({
  matcher: isAnyOf(loginSuccess, logout),
  effect: async (_action, api) => {
    const state = api.getState() as RootState;
    const { token, remember } = state.auth;

    if (token) {
      saveAuth({ token, remember });
    } else {
      clearAuth();
    }
  },
});

export const store = configureStore({
  reducer: { auth: authReducer,
    [sessionApi.reducerPath]: sessionApi.reducer,
   },

  preloadedState: {
    auth: {
      token: preloaded.token,
      remember: preloaded.remember ?? false,
    },
  },
  middleware: (gDM) => gDM().prepend(listenerMiddleware.middleware).concat(sessionApi.middleware),
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
