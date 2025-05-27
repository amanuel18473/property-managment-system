"use client";

import { setClientAuthToken } from "@/lib/axios-instance";
import { getMyProfile } from "@/services/auth/auth-service";
import { User } from "@/types/user.type";
import React, { useEffect, useState } from "react";
import { useContext } from "react";

type AuthContextType = {
  accessToken: string | null;
  setAccessToken: React.Dispatch<React.SetStateAction<string | null>>;
  isAuthenticated: boolean;
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
  isAdmin?: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
};

const AuthContext = React.createContext<AuthContextType>({
  accessToken: null,
  setAccessToken: () => {},
  isAuthenticated: false,
  setIsAuthenticated: () => {},
  isAdmin: false,
  setIsAdmin: () => {},
  user: null,
  setUser: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("access_token");
    console.log("storedToken", storedToken);
    if (storedToken) {
      setAccessToken(storedToken);
      setClientAuthToken(storedToken);
    }

    const getProfile = async () => {
      // const res = await getMyProfile({ accessToken: storedToken });
      const res = await getMyProfile();
      console.log("getProfile", res);
      if (res.success) {
        setUser(res.user || null);
        setIsAuthenticated(true);
        setIsAdmin(res.user?.role === "admin");
      } else {
        setUser(null);
        setIsAuthenticated(false);
        setIsAdmin(false);
        setAccessToken(null);
      }
    };
    getProfile();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        setAccessToken,
        isAuthenticated,
        setIsAuthenticated,
        isAdmin,
        setIsAdmin,
        user,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export default AuthContext;

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuthContext must be used within AuthProvider");
  return context;
};
