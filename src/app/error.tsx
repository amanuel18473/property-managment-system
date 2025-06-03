"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-red-50 dark:bg-red-950">
      <div className="max-w-md w-full space-y-4 p-6 border border-red-200 dark:border-red-800 bg-white dark:bg-red-900 rounded-xl shadow">
        <h2 className="text-xl font-bold text-red-700 dark:text-red-300">
          Something went wrong
        </h2>
        <p className="text-sm text-red-600 dark:text-red-400">
          {error.message || "An unexpected error occurred."}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2 text-sm font-medium bg-red-600 hover:bg-red-700 text-white rounded-md"
          >
            Try Again
          </button>
          <button
            onClick={() => location.reload()}
            className="px-4 py-2 text-sm font-medium border border-red-600 text-red-600 hover:bg-red-100 dark:hover:bg-red-800 rounded-md"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </main>
  );
}
