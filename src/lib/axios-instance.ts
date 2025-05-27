import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const accessToken = localStorage.getItem("access_token");
      console.log("cookies in the axios interceptor", accessToken);
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const setClientAuthToken = (token: string | null) => {
  if (token) {
    axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    console.log(
      "axiosInstance.defaults.headers.common",
      axiosInstance.defaults.headers.common
    );
  } else {
    delete axiosInstance.defaults.headers.common["Authorization"];
  }
};

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config as any;

//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry &&
//       !originalRequest.url.includes("/auths/refresh")
//     ) {
//       originalRequest._retry = true;

//       try {
//         const res = await axiosInstance.get("/auths/refresh"); // gets new token from httpOnly cookie

//         const newAccessToken = res.data.accessToken;
//         localStorage.setItem("access_token", newAccessToken);
//         setClientAuthToken(newAccessToken);

//         return axiosInstance(originalRequest); // retry failed request
//       } catch (refreshError) {
//         window.location.href = "/login";
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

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
