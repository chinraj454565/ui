import axios from "axios";
import ky from "ky";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const af = axios.create({
  baseURL: BASE_URL + "/api/v1",
  withCredentials: true,
});

// Better Auth via same-origin Next.js proxy at /api/auth/* — avoids the
// CORS preflight and SameSite=Lax cookie problems that block cross-site
// fetches from working with the Better Auth cookies set by api.instadost.com.
export const afAuth = axios.create({
  baseURL: `${BASE_URL}/api/auth`,
  withCredentials: true,
});

export const kf = ky.create({
  prefixUrl: `${BASE_URL}/api/v1`,
  credentials: "include",
  throwHttpErrors: false,
});
