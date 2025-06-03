import { isAxiosError } from "axios";
import { toast } from "sonner";

export const handleApiError = (error: unknown) => {
  if (isAxiosError(error)) {
    const statusCode = error.response?.status;
    const errorMessage = error.response?.data?.message || error.message;
    if (error.code === "ERR_NETWORK") {
      toast.error("Network Error", {
        description: "Please check your internet connection and try again.",
      });
      return;
    }

    switch (statusCode) {
      case 400:
        if (error.response?.data?.errors) {
          const validationErrors = error.response.data.errors;
          Object.entries(validationErrors).forEach(([field, messages]) => {
            toast.error(
              `${field}: ${Array.isArray(messages) ? messages[0] : messages}`
            );
          });
        } else {
          toast.error("Invalid Request", {
            description:
              errorMessage || "Please check your input and try again.",
          });
        }
        break;
      case 401:
        toast.error("Unauthorized", {
          description: "Please log in to continue.",
        });
        break;
      case 403:
        toast.error("Access Denied", {
          description: "You don't have permission to perform this action.",
        });
        break;
      case 404:
        toast.error("Not Found", {
          description: "The requested resource could not be found.",
        });
        break;
      case 413:
        toast.error("File Too Large", {
          description: "The uploaded image(s) exceed the maximum size limit.",
        });
        break;
      case 415:
        toast.error("Unsupported Media Type", {
          description: "The uploaded file type is not supported.",
        });
        break;
      case 500:
        toast.error("Server Error", {
          description: "An unexpected error occurred. Please try again later.",
        });
        break;
      default:
        if (error.request) {
          toast.error("Network Error", {
            description: "Please check your internet connection and try again.",
          });
        } else {
          toast.error("Error", {
            description: errorMessage || "An unexpected error occurred.",
          });
        }
    }
  } else if (error instanceof Error) {
    toast.error("Error", {
      description: error.message,
    });
  } else {
    toast.error("Unknown Error", {
      description: "An unexpected error occurred. Please try again.",
    });
  }
};
