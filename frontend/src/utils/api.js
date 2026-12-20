
import axios from "axios";

const api = axios.create({
  baseURL: "https://blog-app-backend-8f0f.onrender.com/api",
  timeout: 60000,
  headers: {
    Accept: "application/json",
  },
});

export default api;
