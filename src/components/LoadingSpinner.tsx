"use client";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useToggleThem"; // Corrected import path

export default function LoadingSpinner() {
  const [dots, setDots] = useState("");
  const { theme, mounted } = useTheme(); // <- Use your theme hook

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen bg-gradient-to-br 
        ${
          theme === "dark"
            ? "from-gray-900 to-gray-800"
            : "from-gray-100 to-gray-50"
        }`}
    >
      {/* Spinner Container */}
      <div className="relative w-28 h-28 sm:w-24 sm:h-24">
        <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-4 border-transparent border-t-blue-400 rounded-full animate-spin-reverse"></div>
        <div className="absolute inset-8 border-4 border-transparent border-t-blue-300 rounded-full animate-spin"></div>
      </div>

      {/* Loading Text */}
      <p
        className={`mt-4 text-lg font-medium ${
          theme === "dark" ? "text-gray-300" : "text-gray-700"
        }`}
      >
        Checking Authorization{dots}
      </p>
      <p
        className={`mt-2 text-sm text-center max-w-xs ${
          theme === "dark" ? "text-gray-400" : "text-gray-500"
        }`}
      >
        Please wait while we verify your credentials and prepare your the
        content
      </p>

      {/* Progress Bar */}
      <div
        className={`w-60 sm:w-48 h-1.5 rounded-full mt-6 overflow-hidden relative ${
          theme === "dark" ? "bg-gray-700" : "bg-gray-300"
        }`}
      >
        <div className="absolute h-full w-1/3 bg-blue-500 rounded-full animate-progress"></div>
      </div>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes spin-reverse {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(-360deg);
          }
        }

        @keyframes progress {
          0% {
            left: -40%;
          }
          100% {
            left: 100%;
          }
        }

        .animate-spin-reverse {
          animation: spin-reverse 1.2s linear infinite;
        }

        .animate-progress {
          animation: progress 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
