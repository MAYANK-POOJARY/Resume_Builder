import axios from "axios";

const api = axios.create({
  baseURL: "/api", // every request starts with /api
  headers: { "Content-Type": "application/json" },
});

// Runs on every failed response. Our API always sends { message } on errors,
// so we copy it onto error.message. Pages can then just use err.message.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    error.message = error.response?.data?.message || "Something went wrong";
    return Promise.reject(error);
  }
);

export default api;