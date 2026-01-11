import axios from "axios";
import {BACKEND_URL} from "@/src/utils/const"

export const apiClient = axios.create({
  baseURL: BACKEND_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});
