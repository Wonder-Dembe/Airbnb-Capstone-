
import axios from "axios";

const API = axios.create({
  baseURL: "https://airbnb-capstone-0wjr.onrender.com/api",
});

// Automatically attach the customer's JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;

