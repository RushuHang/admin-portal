import axios from "axios";

// // Create Basic Auth header (username:password -> base64)
// const basicAuth = "Basic YWRtaW46YWRtaW4xMjM=";

const sessionApi = axios.create({
  baseURL: import.meta.env.VITE_SESSION_API_URL ?? "http://10.0.22.2:8080/api/v1/sessions",
  headers: {
    "Authorization": "Basic YWRtaW46YWRtaW4xMjM=",
  },
});

export default sessionApi;
