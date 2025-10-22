import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import ky from "ky";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

// Function to invalidate session - will be set by the app
let invalidateSession: (() => void) | null = null;

export const setSessionInvalidator = (invalidator: () => void) => {
  invalidateSession = invalidator;
};

console.log(BASE_URL);

export const af = axios.create({
  baseURL: BASE_URL + "/api/v1",
  withCredentials: true,
});

// Track if we're currently refreshing to avoid multiple refresh calls
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (error: any = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

// af.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   async (error: AxiosError) => {
//     const originalRequest = error.config as InternalAxiosRequestConfig & {
//       _retry?: boolean;
//     };

//     // Handle 401 errors - try to refresh token
//     if (
//       error.response &&
//       error.response.status === 401 &&
//       !originalRequest._retry
//     ) {
//       // Don't retry refresh or login endpoints
//       if (
//         originalRequest.url?.includes("/auth/refresh") ||
//         originalRequest.url?.includes("/auth/login") ||
//         originalRequest.url?.includes("/auth/register")
//       ) {
//         return Promise.reject(error);
//       }

//       if (isRefreshing) {
//         // If already refreshing, queue this request
//         return new Promise((resolve, reject) => {
//           failedQueue.push({ resolve, reject });
//         })
//           .then(() => {
//             return af(originalRequest);
//           })
//           .catch((err) => {
//             return Promise.reject(err);
//           });
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         // Call refresh endpoint
//         await af.post("/store/auth/refresh");

//         // Refresh successful, invalidate session to refetch user data
//         if (invalidateSession) {
//           invalidateSession();
//         }

//         // Process queued requests
//         processQueue();
//         isRefreshing = false;

//         // Retry the original request
//         return af(originalRequest);
//       } catch (refreshError) {
//         // Refresh failed, reject all queued requests
//         processQueue(refreshError);
//         isRefreshing = false;

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

export const kf = ky.create({
  prefixUrl: `${BASE_URL}/api/v1`,
  credentials: "include",
  throwHttpErrors: false,
});
