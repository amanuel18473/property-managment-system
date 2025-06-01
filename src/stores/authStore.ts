"use client";

import { create } from "zustand";
import { User } from "@/types/user.type";
import axiosInstance from "@/lib/axios-instance";
import { toast } from "sonner";
import axios, { AxiosError, isAxiosError } from "axios";
type AuthState = {
  user: User | null;
  accessToken: string;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isFetchingUserData: boolean;
  isLoginLoading: boolean;

  setUser: (user: User | null) => void;
  setAccessToken: (token: string) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsAdmin: (value: boolean) => void;
  setIsFetchingUserData: (value: boolean) => void;
  setIsLoginLoading: (value: boolean) => void;

  fetchUserData: () => Promise<void>;
  login: (
    email: string,
    password: string,
    callback: () => void
  ) => Promise<void>;
  logout: (callback?: () => void) => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: "",
  isAuthenticated: false,
  isAdmin: false,
  isFetchingUserData: true,
  isLoginLoading: false,
  setUser: (user) => set({ user }),
  setAccessToken: (token) => set({ accessToken: token }),
  setIsAuthenticated: (value) => set({ isAuthenticated: value }),
  setIsAdmin: (value) => set({ isAdmin: value }),
  setIsFetchingUserData: (value) => set({ isFetchingUserData: value }),
  setIsLoginLoading: (value) => set({ isLoginLoading: value }),

  fetchUserData: async () => {
    set({ isFetchingUserData: true });
    console.log("feching user data");
    try {
      const response = await axiosInstance.get("/auth/get-profile", {
        withCredentials: true,
      });

      const data = response.data?.data?.user || response.data?.data;
      if (data && data._id && data.email) {
        set({
          user: data,
          isAuthenticated: true,
          isAdmin: data.role === "admin",
          isFetchingUserData: false,
        });
      } else {
        throw new Error("Invalid user data");
      }
    } catch (err: unknown) {
      console.log("fetching user data failed.", err);
      if (isAxiosError(err)) {
        const error = err as AxiosError;
        const status = error?.response?.status;
        if (
          status === 400 ||
          status === 401 ||
          status === 403 ||
          status === 404
        ) {
          console.warn("User not authenticated or not found");
          set({
            user: null,
            isAuthenticated: false,
            isAdmin: false,
          });
        } else {
          set({
            user: null,
            isAuthenticated: false,
            isAdmin: false,
          });
          console.error("Critical error fetching user data:", error);
          throw error;
        }
      }
    } finally {
      set({
        isFetchingUserData: false,
      });
    }
  },
  login: async (email: string, password: string, callback: () => void) => {
    console.log("login called");
    console.log(callback);
    callback();

    set({
      isLoginLoading: true,
    });
    try {
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      const { status: httpStatus, statusText } = response;
      if (httpStatus >= 200 && httpStatus < 300) {
        const { success, user, message, accessToken } = response.data;
        if (!success || !user || !accessToken) {
          toast.error("Login Failed", {
            description:
              message || "Invalid credentials or malformed server response.",
          });
          return;
        }
        callback();

        toast.success("Success", {
          description: message || "Logged in successfully",
        });

        set({
          user,
          accessToken,
          isAuthenticated: true,
          isAdmin: user.role === "admin",
        });
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const { response } = error;
        const status = response?.status || 500;
        const errorMsg =
          response?.data?.message ||
          response?.statusText ||
          error.message ||
          "Login failed.";

        let title = "Login Failed";
        let description = `(${status || 500}) ${errorMsg}`;

        if (status === 400) {
          title = "Invalid Request";
        } else if (status === 401) {
          title = "Unauthorized";
          description = "Invalid email or password.";
        } else if (status >= 500) {
          title = "Server Error";
          description =
            "Something went wrong on the server. Please try again later.";
        }

        toast.error(title, { description: errorMsg || description });
      } else {
        toast.error("Login Failed", {
          description: "An unexpected error occurred. Please try again.",
        });
      }
    } finally {
      set({
        isLoginLoading: false,
      });
    }
  },

  logout: async (callback?: () => void) => {
    try {
      const response = await axiosInstance.get("/auth/logout", {
        withCredentials: true,
      });

      const { message } = response.data;
      const { status: httpStatus, statusText } = response;
      if (httpStatus >= 200 && httpStatus < 300) {
        set({
          user: null,
          accessToken: "",
          isAuthenticated: false,
          isAdmin: false,
        });
        if (callback) {
          callback();
        }
        toast.success("Success", {
          description: message || "Logged out successfully",
        });
      } else {
        toast.error("Logout Failed", {
          description:
            message ||
            statusText ||
            "Unexpected error occurred. Logout unsuccessful.",
        });
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Logout failed";

        const statusCode = error.response?.status;
        const statusText = error.response?.statusText;

        toast.error("Logout Failed", {
          description: `${statusCode ? `(${statusCode}) ` : ""}${errorMessage}${
            statusText ? ` - ${statusText}` : ""
          }`,
        });
      } else {
        toast.error("Logout Failed", {
          description: "An unknown error occurred during logout.",
        });
      }
    }
  },
}));
