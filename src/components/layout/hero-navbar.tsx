"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import LanguageChoice from "../shared/language-choice";
import { tokenNames } from "@/middleware";
import toast from "react-hot-toast";
import { logoutHandler } from "@/services/auth/auth-service";
import { useRouter } from "next/navigation";

export default function HeroNavbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const cookies = new Cookies();
  const router = useRouter();

  useEffect(() => {
    const token = cookies.get(tokenNames.ACCESS_TOKEN);
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = async () => {
    console.log("🚪 Logging out...");

    try {
      const res = await logoutHandler();

      if (res.success) {
        toast.success(res.message || "Logout successful");
        console.log(" Logout successful:", res);
        setIsAuthenticated(false);
        router.replace("/login");
      } else {
        toast.error(res.message || "Logout failed. Please try again.");
        console.warn("Logout failed:", res);
      }
    } catch (err: any) {
      const message = err?.message || "An unexpected error occurred";
      toast.error(message);
    }
  };

  return (
    <nav className="w-full bg-transparent py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-primary-yellow text-2xl font-extrabold tracking-wide"
        >
          Trust Properties
        </Link>

        {/* Right Side Links */}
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

          {/* Language Selector */}
          <LanguageChoice />

          {/* Auth Links */}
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
