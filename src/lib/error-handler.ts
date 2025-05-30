import axios, { AxiosError } from "axios";

export type ServiceErrorResponse = {
  success: false;
  message: string;
  statusCode: number;
  statusText: string;
};

export function handleServiceError(
  error: unknown,
  context: string
): ServiceErrorResponse {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;
    const statusCode = axiosError.response?.status || 500;
    const statusText = axiosError.response?.statusText || "Unknown Error";
    const serverMsg =
      (axiosError.response?.data as any)?.message || axiosError.message;

    let title = `Error while ${context}`;
    let description = serverMsg || statusText;

    switch (statusCode) {
      case 400:
        title = "Bad Request";
        description = "Invalid request parameters";
        break;
      case 401:
        title = "Unauthorized";
        description = "Session expired or invalid credentials";
        break;
      case 403:
        title = "Forbidden";
        description = "You don't have permission for this action";
        break;
      case 404:
        title = "Not Found";
        description = "Requested resource not found";
        break;
      case 409:
        title = "Conflict";
        description = "Resource conflict detected";
        break;
      default:
        if (statusCode >= 500) {
          title = "Server Error";
          description = "Internal server error. Please try again later";
        }
    }

    return {
      success: false,
      message: `${title}: ${description}`,
      statusCode,
      statusText,
    };
  }

  if (error instanceof Error) {
    return {
      success: false,
      message: `Non-Axios error while ${context}: ${error.message}`,
      statusCode: 500,
      statusText: "Client Error",
    };
  }

  return {
    success: false,
    message: `Unknown error occurred while ${context}`,
    statusCode: 500,
    statusText: "Unknown Error",
  };
}
