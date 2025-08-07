import axios from "axios";
import ky from "ky";

export const af = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  withCredentials: true,
});

export const kf = ky.create({
  prefixUrl: `${process.env.NEXT_PUBLIC_BASE_URL}`,
  credentials: "include",
  throwHttpErrors: false,
});
