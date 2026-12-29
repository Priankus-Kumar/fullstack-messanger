import axios from "axios";
import { useContext } from "react";
import { Mystore } from "../Context/MyStore";

export default function useApi() {
  const { accessToken, setAccessToken } = useContext(Mystore);

  const api = axios.create({
    baseURL: "/api/v1",
    withCredentials: true,
  });

  api.interceptors.request.use((config) => {
    // on a retry, keep the new token and do not put the old one back
    if (accessToken && !config._retry) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      // never call refresh for these requests (this stops the loop)
      const skipRefresh = ["/auth/refresh", "/auth/login"].includes(originalRequest.url);

      if (error.response?.status === 401 && !originalRequest._retry && !skipRefresh) {
        originalRequest._retry = true;

        try {
          const res = await api.get("/auth/refresh");
          const newAccessToken = res.data.accesstoken;
          setAccessToken(newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          setAccessToken(null);
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    },
  );

  return api;
}