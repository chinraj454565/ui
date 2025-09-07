import axios from "axios";
import ky from "ky";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

console.log(BASE_URL)

export const af = axios.create({
  baseURL: BASE_URL+ "/api/v1",
  withCredentials: true,
});

export const kf = ky.create({
  prefixUrl: `${BASE_URL}/api/v1`,
  credentials: "include",
  throwHttpErrors: false,
});
