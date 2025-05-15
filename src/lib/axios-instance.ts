import { tokenNames } from "@/middleware";
import axios from "axios";
import Cookies from "universal-cookie";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});
console.log("Axios Base URL:", axiosInstance.defaults.baseURL);

axiosInstance.interceptors.request.use(
  (config) => {
    // Optional: if you're using non-HttpOnly tokens, set auth header here
    const cookies = new Cookies();
    const accessToken = cookies.get(tokenNames.ACCESS_TOKEN);
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }

    return config;
  },
  // (error) => Promise.reject(error)
);

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error: AxiosError) => {
//     const originalRequest = error.config as any;

//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry &&
//       !originalRequest.url.includes("/auths/refresh")
//     ) {
//       originalRequest._retry = true;

//       try {
//         const refreshResponse = await axiosInstance.post("/auths/refresh");

//         // Optionally log new token info here if needed
//         console.log("🔄 Token refreshed", refreshResponse);

//         return axiosInstance(originalRequest);
//       } catch (refreshError: any) {
//         console.error("❌ Token refresh failed:", refreshError);

//         console.error(
//           "❌ Token refresh failed:",
//           refreshError?.response?.status || refreshError
//         );

//         if (typeof window !== "undefined") {
//           window.location.href = "/login";
//         }

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );
export const axiosAuthInstance = axios.create({
  baseURL: process.env.NEXTAUTH_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default axiosInstance;
