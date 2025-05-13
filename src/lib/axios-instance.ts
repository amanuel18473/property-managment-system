import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL ,
  headers: {
    "Content-Type": "application/json",
  },
});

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

export default axiosInstance;
