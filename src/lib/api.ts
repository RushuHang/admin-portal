import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import axios, { AxiosError } from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://10.0.22.5:8080/api/v1",
  headers: { "Content-Type": "application/json" },
  // auth: {
  //   username: import.meta.env.VITE_API_USER ?? "user",
  //   password: import.meta.env.VITE_API_PASS ?? "test",
  // },
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (import.meta.env?.DEV) {
      console.log(config.method?.toUpperCase(), config.baseURL, config.url);
    }
    if (config.params) console.log("Params:", config.params);
    if (config.data) {
      try {
        console.log("Data:", JSON.parse(JSON.stringify(config.data)));
      } catch {
        console.log("Data:", config.data);
      }
    }
    return config;
  },
  (error: AxiosError) => {
    if (import.meta.env?.DEV) console.error("Request error:", error.message);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response: AxiosResponse) => {
    if (import.meta.env?.DEV) {
      console.log(" Success", response.status, response.config.url);
    }
    return response;
  },
  // (error: AxiosError) => {
  //   const payload = (error.response?.data as any) ?? error.message;
  //   console.error(" API Error:", payload);
  //   return Promise.reject(error);
  // }
  (error: AxiosError<unknown>) => {
    let payload: unknown;
    if (error.response?.data) {
      payload = error.response.data;
    } else {
      payload = error.message;
    }
    console.error("API Error:", payload);
    return Promise.reject(error);
  }
);

export default api;
