import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      // console.error("❌ Axios Network Error:", error.message);
      return { data: null };
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/refresh`,
          { withCredentials: true }
        );

        console.log("refresh Response", refreshResponse);

        const newAccessToken = refreshResponse.data?.accessToken;
        if (newAccessToken) {
          return axiosInstance(originalRequest);
        }
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
