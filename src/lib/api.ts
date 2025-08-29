import axios from "axios";
import { useAuthStore } from "@/store/auth";


export const apiClient = axios.create({
  baseURL: "https://fe-test-api.nwappservice.com",
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);