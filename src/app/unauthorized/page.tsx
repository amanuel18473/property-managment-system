"use client";

import { ShieldOff, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState, Suspense } from "react";
import { useRouter } from "next/navigation";

export function UnauthorizedPage() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    setSessionId(`UNATH-${Date.now()}`);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="animate-pulse mx-auto">
          <ShieldOff className="h-24 w-24 text-red-500 dark:text-red-400 mx-auto mb-6" />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">
            Access Restricted
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
            You don&lsquo;t have the necessary permissions to view this resource
          </p>

          <div className="py-4">
            <div className="w-full max-w-xs mx-auto space-y-2">
              <Button
                onClick={() => router.replace("/")}
                className="w-full shadow-lg gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Return to Homepage
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 border-gray-200 dark:border-gray-700">
          <div className="grid gap-4 md:grid-cols-2 text-left max-w-3xl mx-auto">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Possible Reasons
              </h3>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                <li>Invalid user permissions</li>
                <li>Session timeout</li>
                <li>Restricted content access</li>
                <li>Organization policy restrictions</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Next Steps
              </h3>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                <li>Contact your system administrator</li>
                <li>Verify your account permissions</li>
                <li>Check your authentication status</li>
                <li>Request access elevation</li>
              </ul>
            </div>
          </div>

          {sessionId && (
            <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
              Error Code: 403 Forbidden | Session ID: {sessionId}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function UnauthorizedPageWithSuspense() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UnauthorizedPage />
    </Suspense>
  );
}

export default UnauthorizedPageWithSuspense;
