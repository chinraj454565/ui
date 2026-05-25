import axios from "axios";
import ky from "ky";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1`;

export const af = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "x-platform": "web",
  },
});

export const kf = ky.create({
  prefixUrl: API_URL,
  credentials: "include",
  throwHttpErrors: false,
});
