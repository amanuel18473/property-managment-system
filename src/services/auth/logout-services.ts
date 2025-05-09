import axiosInstance from "@/lib/axios-instance";
import { signOut } from "next-auth/react";

const logoutHandler = async () => {
  try {
    const refreshToken = localStorage.getItem("refreshToken");
    if (refreshToken) {
      // Call backend API to invalidate refresh token
      await axiosInstance.post(`${process.env.API_BASE_URL}/auth/logout`, {
        refreshToken,
      });
    }
    // Clear tokens from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("tokenExpirationTime");

    // Sign out NextAuth
    signOut({ callbackUrl: "/" });
  } catch (error) {
    console.error("Logout error", error);
  }
};

export default logoutHandler;
