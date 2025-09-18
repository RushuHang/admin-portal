import axios from "axios";

const sessionApi = axios.create({
  baseURL: import.meta.env.VITE_SESSION_API_URL ?? "http://10.0.22.2:8080/api/v1",
  headers: { "Content-Type": "application/json" },
});

export default sessionApi;
