"use client";

import { create } from "zustand";
import { User } from "@/types/user.type";
import { persist } from "zustand/middleware";
import axiosInstance from "@/lib/axios-instance";
import { toast } from "sonner";
type AuthState = {
  user: User | null;
  accessToken: string;
  isAuthenticated: boolean;
  isAdmin: boolean;
  loading: boolean;

  // setters
  setUser: (user: User | null) => void;
  setAccessToken: (token: string) => void;
  setIsAuthenticated: (value: boolean) => void;
  setIsAdmin: (value: boolean) => void;
  setLoading: (value: boolean) => void;

  // actions
  fetchUserProfile: () => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: "",
      isAuthenticated: false,
      isAdmin: false,
      loading: true,

      setUser: (user) => set({ user }),
      setAccessToken: (token) => set({ accessToken: token }),
      setIsAuthenticated: (value) => set({ isAuthenticated: value }),
      setIsAdmin: (value) => set({ isAdmin: value }),
      setLoading: (value) => set({ loading: value }),

      fetchUserProfile: async () => {
        set({ loading: true });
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
              loading: false,
            });
          } else {
            throw new Error("Invalid user data");
          }
        } catch (error: any) {
          set({
            user: null,
            isAuthenticated: false,
            isAdmin: false,
            loading: false,
          });

          toast.error("Auth Error", {
            description: "Failed to fetch profile. Please log in again.",
          });
        }
      },

      logout: async () => {
        try {
          const response = await axiosInstance.get("/auth/logout", {
            withCredentials: true,
          });

          const { message } = response.data;

          set({
            user: null,
            accessToken: "",
            isAuthenticated: false,
            isAdmin: false,
          });

          toast.success("Logout Successful", {
            description: message || "Logged out successfully",
          });
        } catch (error: any) {
          toast.error("Logout Failed", {
            description: error?.response?.data?.message || "Logout failed",
          });
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
        isAdmin: state.isAdmin,
      }),
    }
  )
);
