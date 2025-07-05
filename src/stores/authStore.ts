"use client";

import { create } from "zustand";
import { User } from "@/types/user.type";
import axiosInstance from "@/lib/axios-instance";
import { toast } from "sonner";
import { handleApiError } from "@/lib/handleApiError";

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
  isLoggingOut: boolean;
  setIsLoggingOut: (value: boolean) => void;

  fetchUserData: () => Promise<void>;
  login: (
    email: string,
    password: string,
    callback: () => void
  ) => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  updatePassword: (data: any) => Promise<void>;
  updateProfileAvatar: (image: File) => Promise<void>;
  logout: (callback?: () => void) => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: "",
  isAuthenticated: false,
  isAdmin: false,
  isFetchingUserData: true,
  isLoginLoading: false,
  isLoggingOut: false,
  setIsLoggingOut: (value) => set({ isLoggingOut: value }),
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
        });
      } else {
        set({ user: null, isAuthenticated: false, isAdmin: false });
      }
    } catch (err: unknown) {
      // handleApiError(err);
      console.log("fetching user data failed.", err);
      set({
        user: null,
        isAuthenticated: false,
        isAdmin: false,
      });
    } finally {
      set({
        isFetchingUserData: false,
      });
    }
  },
  login: async (email: string, password: string, callback: () => void) => {
    set({
      isLoginLoading: true,
    });

    try {
      const response = await axiosInstance.post("/auth/login", {
        email,
        password,
      });
      console.log("login response ", response);

      const { status: httpStatus } = response;
      if (httpStatus >= 200 && httpStatus < 300) {
        callback();

        const { success, user, message, accessToken } = response.data;
        if (!success || !user || !accessToken) {
          toast.error("Login Failed", {
            description:
              message || "Invalid credentials or malformed server response.",
          });
          return;
        }

        toast.success("Success", {
          description: message || "Successfully logged in.",
        });
        set({
          user,
          accessToken,
          isAuthenticated: true,
          isAdmin: user.role === "admin",
        });
      }
    } catch (error: unknown) {
      console.log("login error", error);
      handleApiError(error);
    } finally {
      set({
        isLoginLoading: false,
      });
    }
  },
  updateProfile: async (data: any) => {
    try {
      const response = await axiosInstance.patch(
        "auth/update-profile",
        {
          fullName: data.fullName,
          phoneNumber: data.phoneNumber,
        },
        {
          withCredentials: true,
        }
      );
      console.log("profile updated", response);
      const { message } = response.data;
      if (response.status === 200) {
        toast.success("Success", {
          description: message || "Profile updated successfully",
        });
        set({
          user: response.data.user,
        });
      } else {
        toast.error("Update Failed", {
          description: message || "Failed to update profile",
        });
      }
    } catch (error: unknown) {
      handleApiError(error);
    }
  },
  updatePassword: async (data: any) => {
    try {
      const response = await axiosInstance.put("/auth/update-password", data, {
        withCredentials: true,
      });
      const { success, message } = response.data;
      if (success) {
        toast.success("Success", {
          description: message || "Password updated successfully",
        });
        set({
          user: response.data.user,
        });
      } else {
        toast.error("Update Failed", {
          description: message || "Failed to update password",
        });
      }
    } catch (error: unknown) {
      handleApiError(error);
    }
  },
  updateProfileAvatar: async (image: File) => {
    try {
      const formData = new FormData();
      formData.append("image", JSON.stringify(image));
      const response = await axiosInstance.put("/auth/uplode-image", formData, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const { success, message } = response.data;
      if (success) {
        toast.success("Success", {
          description: message || "Profile updated successfully",
        });
        set({
          user: response.data.user,
        });
      } else {
        toast.error("Update Failed", {
          description: message || "Failed to update profile",
        });
      }
    } catch (error: unknown) {
      handleApiError(error);
    }
  },

  logout: async (callback?: () => void) => {
    const confirmLogout = async () => {
      set({ isLoggingOut: true });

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
          if (callback) callback();

          toast.success("Logged out", {
            description: message || "You have been logged out successfully.",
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
        handleApiError(error);
      } finally {
        set({ isLoggingOut: false });
      }
    };

    toast.warning("Confirm Logout", {
      description: "Are you sure you want to log out?",
      action: {
        label: "Yes, Log out",
        onClick: () => {
          confirmLogout();
        },
      },
      cancel: {
        label: "Cancel",
        onClick: () => {
          toast("Logout cancelled", {
            description: "You remain signed in.",
            duration: 2500,
          });
        },
      },
      duration: 7000,
    });
  },
}));
