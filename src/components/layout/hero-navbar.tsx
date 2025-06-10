"use client";

import Link from "next/link";
import LanguageChoice from "../shared/language-choice";

import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useShallow } from "zustand/react/shallow";

export default function HeroNavbar() {
  const { isAuthenticated, logout: handleLogout } = useAuthStore(
    useShallow((state) => ({
      isAuthenticated: state.isAuthenticated,
      logout: state.logout,
    }))
  );

  const router = useRouter();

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

          {/* <LanguageChoice /> */}

          {isAuthenticated ? (
            <button
              onClick={() => handleLogout(() => router.replace("/login"))}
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
