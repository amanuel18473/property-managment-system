import axios, { AxiosError } from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});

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
//         await axiosInstance.get("/auths/refresh");

//         return axiosInstance(originalRequest);
//       } catch (refreshError: any) {
//         console.error("❌ Token refresh failed:", refreshError);

//         if (typeof window !== "undefined") {
//           window.location.href = "/login";
//         }

//         return axiosInstance(originalRequest);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

export default axiosInstance;
