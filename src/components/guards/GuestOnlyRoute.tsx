"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";
import { toast } from "sonner";

interface Props {
  children: React.ReactNode;
}

const GuestOnlyRoute = ({ children }: Props) => {
  const router = useRouter();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoginLoading = useAuthStore((state) => state.isLoginLoading);

  useEffect(() => {
    if (!isLoginLoading && isAuthenticated) {
      // toast.error("Access denied", {
      //   description: "you're already logged in!",
      // });
      // router.replace("/");

      return;
    }
  });

  return <>{children}</>;
};

export default GuestOnlyRoute;
