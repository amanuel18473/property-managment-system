"use client";
import { useEffect, useState } from "react";

export default function LoadingSpinner({
  title = "Checking Authorization",
  message = " Please wait while we verify your credentials and prepare your the content",
}: {
  title?: string;
  message?: string;
}) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-900 dark:to-gray-800">
      <div className="relative w-28 h-28 sm:w-24 sm:h-24">
        <div className="absolute inset-0 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-4 border-transparent border-t-blue-400 rounded-full animate-spin-reverse"></div>
        <div className="absolute inset-8 border-4 border-transparent border-t-blue-300 rounded-full animate-spin"></div>
      </div>

      <p className="mt-4 text-lg font-medium text-gray-700 dark:text-gray-300">
        {title} {dots}
      </p>
      <p className="mt-2 text-sm text-center max-w-xs text-gray-500 dark:text-gray-400">
        {message}
      </p>

      <div className="w-60 sm:w-48 h-1.5 rounded-full mt-6 overflow-hidden relative bg-gray-300 dark:bg-gray-700">
        <div className="absolute h-full w-1/3 bg-blue-500 rounded-full animate-progress"></div>
      </div>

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
