import axios, { AxiosError } from "axios";
import { tokenHandle } from "./token-handle";
import { Storage } from "./storage";

const BE_URL = import.meta.env.VITE_BASE_URL;
const axiosInstance = axios.create({
  baseURL: BE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    try {
      if (error.code === "401") {
        await tokenHandle.renew();
        const config = error.config;
        if (config?.headers) {
          const accessToken = Storage.getAccessToken();
          if (accessToken) {
            config.headers["Authorization"] = `Bearer ${accessToken}`;
          }
          return axiosInstance.request(config);
        }
      }
    } catch (error) {
      console.log(error);
      tokenHandle.clean();
    }
  }
);

interface HTTPRequestConfig {
  url: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  params?: string | null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
}

export const HttpClient = {
  async request(data: HTTPRequestConfig) {
    try {
      const response = await axiosInstance.request({
        url: data.url,
        method: data.method,
        params: data.params,
        data: data.data,
      });
      return response.data;
    } catch (error) {
      console.log(error);
    }
  },
};
