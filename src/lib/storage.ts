// src/lib/storage.ts

const KEY = "auth"; // { token: string | null, remember?: boolean }

export type StoredAuth = { token: string | null; remember?: boolean };

export function loadAuth(): StoredAuth {
  try {
    // prefer sessionStorage first, then fallback to localStorage
    const s = sessionStorage.getItem(KEY);
    if (s) return JSON.parse(s);

    const l = localStorage.getItem(KEY);
    if (l) return JSON.parse(l);
  } catch {}
  return { token: null };
}

export function saveAuth(auth: StoredAuth) {
  try {
    // if remember=true → persist in localStorage, else sessionStorage
    if (auth?.remember) {
      localStorage.setItem(KEY, JSON.stringify(auth));
      sessionStorage.removeItem(KEY);
    } else {
      sessionStorage.setItem(KEY, JSON.stringify(auth));
      localStorage.removeItem(KEY);
    }
  } catch {}
}

export function clearAuth() {
  try {
    sessionStorage.removeItem(KEY);
    localStorage.removeItem(KEY);
  } catch {}
}