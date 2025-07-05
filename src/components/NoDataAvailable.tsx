"use client";
import { FileQuestion, RefreshCw, Home } from "lucide-react";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";

export default function NoDataAvailable() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-16 px-4">
      {/* Animated Icon Container */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-gradient-to-br from-orange-50 to-red-50 rounded-full flex items-center justify-center border-2 border-orange-100 shadow-lg">
          <FileQuestion className="w-16 h-16 text-orange-500" />
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-200 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-red-200 rounded-full animate-pulse delay-300"></div>
      </div>

      {/* Content */}
      <div className="text-center max-w-md space-y-4">
        <h3 className="text-2xl font-bold text-gray-800">No Data Available</h3>
        <p className="text-gray-600 leading-relaxed">
          The information you&apos;re looking for is not available at the
          moment. It might have been removed or is temporarily unavailable.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="flex items-center gap-2 px-6 py-2 border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </Button>
        <Button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white transition-colors"
        >
          <Home className="w-4 h-4" />
          Go Home
        </Button>
      </div>
    </div>
  );
}
