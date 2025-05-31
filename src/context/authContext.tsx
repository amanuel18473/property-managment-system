"use client";

import { User } from "@/types/user.type";
import React, { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import axios from "axios";
import axiosInstance from "@/lib/axios-instance";

type AuthContextType = {
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  isAdmin?: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  accessToken: string;
  setAccessToken: React.Dispatch<React.SetStateAction<string>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  logout: () => Promise<void>;
};

const AuthContext = React.createContext<AuthContextType>({
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  isAdmin: false,
  setIsAdmin: () => {},
  user: null,
  setUser: () => {},
  accessToken: "",
  setAccessToken: () => {},
  loading: false,
  setLoading: () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string>("");
  const router = useRouter();
  const queryClient = useQueryClient();

  const {
    data: profileData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      try {
        const response = await axiosInstance.get("/auth/get-profile", {
          withCredentials: true,
        });

        const {
          data,
          status = true,
          message = "Profile fetched successfully.",
        } = response.data || {};

        const user = data?.user || data; // handle both { user: {} } and direct {}

        if (user && user._id && user.email) {
          return {
            success: true,
            status,
            message,
            statusCode: response.status,
            statusText: response.statusText,
            user,
          };
        }

        return {
          success: false,
          status,
          message: "User profile data missing or malformed.",
          statusCode: response.status,
          statusText: response.statusText,
        };
      } catch (error: unknown) {
        if (axios.isAxiosError(error)) {
          const statusCode = error.response?.status || 500;
          const statusText = error.response?.statusText || "Unknown Error";
          const serverMsg = error.response?.data?.message;

          let title = "Profile Fetch Failed";
          let description = serverMsg || statusText;

          if (statusCode === 401) {
            title = "Unauthorized";
            description = "Session expired or unauthorized access.";
          } else if (statusCode === 403) {
            title = "Forbidden";
            description = "Access to profile is denied.";
          } else if (statusCode === 404) {
            title = "Not Found";
            description = "Profile endpoint not found.";
          } else if (statusCode >= 500) {
            title = "Server Error";
            description = "An internal error occurred. Please try again later.";
          }

          return {
            success: false,
            message: `${title}: ${serverMsg || description}`,
            statusCode,
            statusText,
          };
        }

        return {
          success: false,
          message: "Unknown client-side error occurred while fetching profile.",
          statusCode: 500,
          statusText: "Internal Client Error",
        };
      }
    },
    retry: false,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (!isLoading) {
      if (profileData?.success && profileData.user) {
        setUser(profileData.user);
        setIsAuthenticated(true);
        setIsAdmin(profileData.user.role === "admin");
      } else {
        setUser(null);
        setIsAuthenticated(false);
        setIsAdmin(false);
      }
      setLoading(false);
    }
  }, [profileData, isLoading]);

  useEffect(() => {
    if (error) {
      toast.error("Authentication Error", {
        description:
          "Failed to fetch user profile. Please try logging in again.",
      });
      setUser(null);
      setIsAuthenticated(false);
      setIsAdmin(false);
      setLoading(false);
    }
  }, [error]);

  const logout = async () => {
    try {
      const response = await axiosInstance.get("/auth/logout", {
        withCredentials: true,
      });

      const { message } = response.data;
      const { status: httpStatus, statusText } = response;

      if (httpStatus >= 200 && httpStatus < 300) {
        setUser(null);
        setIsAuthenticated(false);
        setIsAdmin(false);
        setAccessToken("");
        queryClient.clear();

        toast.success("Success", {
          description: message || "Logged out successfully",
        });
        router.push("/login");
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
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        isAdmin,
        setIsAdmin,
        user,
        setUser,
        accessToken,
        setAccessToken,
        loading: loading || isLoading,
        setLoading,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
