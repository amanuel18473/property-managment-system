import axios, { AxiosError } from "axios";
import { tokenNames } from "@/middleware";
import Cookies from "universal-cookie";

const axiosInstance = axios.create({
<<<<<<< HEAD
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ,
=======
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
>>>>>>> 69fd6a0b6c0d9506e3c88526020204ef7c302822
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

<<<<<<< HEAD
// Function to refresh the token
// async function refreshAccessToken(refreshToken: string) {
//   try {
//     const response = await axios.post(
//       `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/refresh`,
//       {
//         refreshToken,
//       }
//     );
//     return response.data.accessToken;
//   } catch (error) {
//     console.error("Failed to refresh access token", error);
//     throw new Error("Failed to refresh access token");
//   }
// }

// // Request interceptor to include token and refresh if needed
// axiosInstance.interceptors.request.use(async (config) => {
//   const token = localStorage.getItem("token"); // Get the access token from localStorage

//   if (token) {
//     const tokenExpirationTime = localStorage.getItem("tokenExpirationTime");
//     const currentTime = Date.now();

//     // Check if the token has expired (using stored expiration time)
//     if (tokenExpirationTime && currentTime > Number(tokenExpirationTime)) {
//       const refreshToken = localStorage.getItem("refreshToken"); // Get refresh token

//       if (refreshToken) {
//         try {
//           const newAccessToken = await refreshAccessToken(refreshToken);
//           localStorage.setItem("token", newAccessToken); // Save new access token
//           config.headers.Authorization = `Bearer ${newAccessToken}`;
//         } catch (error) {
//           // Handle failed refresh or logout
//           console.error("Error refreshing token, logging out", error);
//           localStorage.removeItem("token");
//           localStorage.removeItem("refreshToken");
//         }
//       } else {
//         // If no refresh token is available, logout
//         localStorage.removeItem("token");
//         localStorage.removeItem("refreshToken");
//       }
//     } else {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//   }
//   return config;
// });
=======
axiosInstance.interceptors.request.use(
  (config) => {
    // Optional: if you're using non-HttpOnly tokens, set auth header here
    // const cookies = new Cookies();
    // const accessToken = cookies.get(tokenNames.ACCESS_TOKEN);
    // if (accessToken) {
    //   config.headers["Authorization"] = `Bearer ${accessToken}`;
    // }

    return config;
  },
  (error) => Promise.reject(error)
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
>>>>>>> 69fd6a0b6c0d9506e3c88526020204ef7c302822

export default axiosInstance;
