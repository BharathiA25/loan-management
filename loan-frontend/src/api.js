import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3002/api", // backend base URL
});

// Add token to requests if logged in
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;
