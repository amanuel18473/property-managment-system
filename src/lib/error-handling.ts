import { AxiosError } from "axios";

export class AppError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const handleApiError = (error: unknown): never => {
  if (error instanceof AppError) {
    throw error;
  }

  if (error instanceof AxiosError) {
    const statusCode = error.response?.status;
    const errorMessage = error.response?.data?.message || error.message;

    switch (statusCode) {
      case 400:
        throw new AppError(
          errorMessage || "Invalid request data",
          statusCode,
          "BAD_REQUEST"
        );
      case 401:
        throw new AppError(
          "Unauthorized access. Please login again.",
          statusCode,
          "UNAUTHORIZED"
        );
      case 403:
        throw new AppError(
          "You don't have permission to perform this action",
          statusCode,
          "FORBIDDEN"
        );
      case 404:
        throw new AppError(
          errorMessage || "Resource not found",
          statusCode,
          "NOT_FOUND"
        );
      case 409:
        throw new AppError(
          errorMessage || "Resource already exists",
          statusCode,
          "CONFLICT"
        );
      case 422:
        throw new AppError(
          errorMessage || "Invalid input data",
          statusCode,
          "UNPROCESSABLE_ENTITY"
        );
      case 500:
        throw new AppError(
          "Internal server error. Please try again later.",
          statusCode,
          "INTERNAL_SERVER_ERROR"
        );
      default:
        if (error.response) {
          throw new AppError(
            errorMessage || "An error occurred",
            statusCode,
            "API_ERROR"
          );
        }
        if (error.request) {
          throw new AppError(
            "No response from server. Please check your connection.",
            undefined,
            "NETWORK_ERROR"
          );
        }
        throw new AppError(
          `Request setup failed: ${error.message}`,
          undefined,
          "REQUEST_ERROR"
        );
    }
  }

  // Handle non-Axios errors
  if (error instanceof Error) {
    throw new AppError(error.message);
  }

  // Handle unknown errors
  throw new AppError("An unexpected error occurred");
};

export const isAppError = (error: unknown): error is AppError => {
  return error instanceof AppError;
};

export const getErrorMessage = (error: unknown): string => {
  if (error instanceof AppError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred";
}; 