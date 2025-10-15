// utils/axios.ts
import axios, { AxiosError, AxiosResponse } from "axios";

const devBaseURL = "http://localhost:1024";
const prodBaseURL = "https://test_api.nuraloom.xyz/";

const BASE_URL = devBaseURL;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export default api;
