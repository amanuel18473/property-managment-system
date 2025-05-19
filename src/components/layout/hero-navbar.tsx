"use client";

import Link from "next/link";
import LanguageChoice from "../shared/language-choice";
import toast from "react-hot-toast";
import { logoutHandler } from "@/services/auth/auth-service";
import { useRouter } from "next/navigation";
import { useAuthContext } from "@/context/auth-provider";

export default function HeroNavbar() {
  const { isAuthenticated, setIsAuthenticated, setUser, setAccessToken } =
    useAuthContext();
  const router = useRouter();

  const handleLogout = async () => {
    console.log("🚪 Logging out...");

    try {
      const res = await logoutHandler();

      if (res.success) {
        toast.success(res.message || "Logout successful");
        console.log(" Logout successful:", res);

        setUser(null);
        setAccessToken(null);
        setIsAuthenticated(false);

        router.replace("/login");
      } else {
        toast.error(res.message || "Logout failed. Please try again.");
        console.warn("Logout failed:", res);
      }
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? (err as { message?: string }).message
          : "An unexpected error occurred";
      toast.error(message || "An unexpected error occurred");
    }
  };

  return (
    <nav className="w-full bg-transparent py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="text-primary-yellow text-2xl font-extrabold tracking-wide"
        >
          Trust Properties
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/about-us"
            className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
          >
            About Us
          </Link>
          <Link
            href="/contact-us"
            className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
          >
            Contact Us
          </Link>

          <LanguageChoice />

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              className="text-white hover:text-red-400 transition-colors duration-200 text-base font-medium"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
