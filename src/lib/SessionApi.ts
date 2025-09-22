import axios from "axios";

// Get username & password from .env
const apiUser = import.meta.env.VITE_API_USER ?? "";
const apiPass = import.meta.env.VITE_API_PASS ?? "";

// Create Basic Auth header (username:password -> base64)
const basicAuth = `Basic ${btoa(`${apiUser}:${apiPass}`)}`;

const sessionApi = axios.create({
  baseURL: import.meta.env.VITE_SESSION_API_URL ?? "http://10.0.22.2:8080/api/v1",
  headers: {
    "Content-Type": "application/json",
    "Authorization": basicAuth,
  },
});

export default sessionApi;
