"use client";
import { AlertCircle, RefreshCcw, WifiOff, ServerOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface ErrorProps {
  message?: string;
  onRetry?: () => void;
  statusCode?: number;
}

export default function MachineryError({
  message,
  onRetry,
  statusCode,
}: ErrorProps) {
  const getErrorIcon = () => {
    if (!navigator.onLine) {
      return <WifiOff className="h-12 w-12 text-red-500" />;
    }
    if (statusCode === 500) {
      return <ServerOff className="h-12 w-12 text-red-500" />;
    }
    return <AlertCircle className="h-12 w-12 text-red-500" />;
  };

  const getErrorMessage = () => {
    if (!navigator.onLine) {
      return "No Internet Connection";
    }
    if (statusCode === 404) {
      return "Machinery Not Found";
    }
    if (statusCode === 500) {
      return "Server Error";
    }
    return "Oops! Something went wrong";
  };

  const getErrorDescription = () => {
    if (!navigator.onLine) {
      return "Please check your internet connection and try again.";
    }
    if (statusCode === 404) {
      return "The requested machinery data could not be found.";
    }
    if (statusCode === 500) {
      return "There was a problem with the server. Please try again later.";
    }
    return (
      message ||
      "We encountered an error while loading the machinery data. Please try again."
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-800 rounded-lg border border-red-100 dark:border-red-900"
    >
      <motion.div
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="mb-4"
      >
        <div className="relative">
          {getErrorIcon()}
          <motion.div
            className="absolute inset-0"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.2, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {getErrorIcon()}
          </motion.div>
        </div>
      </motion.div>

      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
        {getErrorMessage()}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-6">
        {getErrorDescription()}
      </p>

      {onRetry && (
        <Button
          onClick={onRetry}
          variant="outline"
          className="group relative overflow-hidden"
          disabled={!navigator.onLine}
        >
          <span className="relative z-10 flex items-center gap-2">
            <RefreshCcw className="h-4 w-4 group-hover:animate-spin" />
            Try Again
          </span>
          <motion.div
            className="absolute inset-0 bg-red-50 dark:bg-red-900/20"
            initial={{ x: "-100%" }}
            whileHover={{ x: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          />
        </Button>
      )}
    </motion.div>
  );
}
