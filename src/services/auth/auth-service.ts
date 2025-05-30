import axiosInstance from "@/lib/axios-instance";
import { RegistrationObject } from "@/lib/validation/registration-validation";
import { LoginObject } from "@/lib/validation/login-validation";
import axios from "axios";
import { User } from "@/types/user.type";
// import { setAuthCookies } from "@/lib/cookie-handler";
// import { DecodedToken, tokenNames } from "@/middleware";
// import { jwtDecode } from "jwt-decode";

export type AuthResponse = {
  success: boolean;
  message: string;
  status?: string;
  statusCode?: number;
  statusText?: string;
  user?: User;
  accessToken?: string;
  activationToken?: string;
};

export async function getMyProfile(): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.get("/auth/get-profile", {
      withCredentials: true,
    });

    const {
      data,
      status = true,
      message = "Profile fetched successfully.",
    } = response.data || {};

    const user = data?.user || data; // handle both { user: {} } and direct {}

    if (user && user._id && user.email) {
      return {
        success: true,
        status,
        message,
        statusCode: response.status,
        statusText: response.statusText,
        user,
      };
    }

    return {
      success: false,
      status,
      message: "User profile data missing or malformed.",
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      const statusCode = error.response?.status || 500;
      const statusText = error.response?.statusText || "Unknown Error";
      const serverMsg = error.response?.data?.message;

      let title = "Profile Fetch Failed";
      let description = serverMsg || statusText;

      if (statusCode === 401) {
        title = "Unauthorized";
        description = "Session expired or unauthorized access.";
      } else if (statusCode === 403) {
        title = "Forbidden";
        description = "Access to profile is denied.";
      } else if (statusCode === 404) {
        title = "Not Found";
        description = "Profile endpoint not found.";
      } else if (statusCode >= 500) {
        title = "Server Error";
        description = "An internal error occurred. Please try again later.";
      }

      return {
        success: false,
        message: `${title}: ${serverMsg || description}`,
        statusCode,
        statusText,
      };
    }

    return {
      success: false,
      message: "Unknown client-side error occurred while fetching profile.",
      statusCode: 500,
      statusText: "Internal Client Error",
    };
  }
}

export async function loginHandler(data: LoginObject): Promise<AuthResponse> {
  try {
    const { email, password } = data;

    if (!email || !password) {
      return {
        success: false,
        message: "Email and password are required.",
        statusCode: 400,
      };
    }

    const response = await axiosInstance.post("/auth/login", data, {
      withCredentials: true,
    });
    const { success, user, accessToken, message, status } = response.data || {};

    if (!success || !user || !accessToken) {
      return {
        success: false,
        status: status,
        message: message || "Invalid credentials or malformed response.",
        statusCode: response.status ?? 401,
        statusText: response.statusText ?? "Unauthorized",
      };
    }

    return {
      success: success,
      message: message || "Login successful.",
      status: status,
      user,
      accessToken,
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Login failed.",
        statusCode: error.response?.status || error.status || 500,
        statusText: error.response?.statusText || error.code,
      };
    }

    return {
      success: false,
      message: "Login failed.",
      statusCode: 500,
      statusText: "Internal Server Error",
    };
  }
}

export async function registerationHandler(
  data: RegistrationObject
): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.post("/auth/register", data, {
      withCredentials: true,
    });

    const { success, message, activationToken, status } = response.data;

    if (!success || !activationToken) {
      return {
        success: success,
        message:
          message || "Registration failed. Invalid response from server.",
        statusCode: response.status,
        statusText: response.statusText,
      };
    }

    return {
      success: success,
      message: message || "Registration successful.",
      status: status,
      statusCode: response.status,
      statusText: response.statusText,
      activationToken: activationToken,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Registration failed due to server error.",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }

    return {
      success: false,
      message: "An unexpected error occurred during registration.",
      statusCode: 500,
      statusText: "Internal Server Error",
    };
  }
}

export async function activateAccount(
  activationCode: string,
  activationToken: string
): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.post(
      "/auth/activate-user",
      {
        activation_code: activationCode,
        activation_token: activationToken,
      },
      {
        withCredentials: true,
      }
    );

    return {
      success: response.data.success,
      status: response.data.status,
      message: response.data.message || "Account activation successful.",
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        status: "fail",
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Activation failed",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }
    return {
      success: false,
      status: "fail",
      message: "Activation failed",
      statusCode: 500,
      statusText: "Internal Server Error",
    };
  }
}

export async function logoutHandler(): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.post(
      "/auth/logout",
      {},
      {
        withCredentials: true,
      }
    );

    return {
      success: response.data.success,
      message: response.data.message || "Logged out successfully",
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Logout failed",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }
    return {
      success: false,
      message: "Logout failed",
      statusCode: 500,
      statusText: "Internal Server Error",
    };
  }
}

export async function forgotPasswordHandler(data: {
  email: string;
  redirectUrl?: string;
}): Promise<AuthResponse> {
  try {
    const { email } = data;

    if (!email) {
      return {
        success: false,
        message: "Email is required.",
        statusCode: 400,
      };
    }

    const response = await axiosInstance.post("/auth/forget", data);
    const { success, message } = response.data || {};

    if (!success || !message) {
      return {
        success: false,
        message: message || "Invalid credentials or malformed response.",
        statusCode: response.status ?? 401,
        statusText: response.statusText ?? "Unauthorized",
      };
    }

    return {
      success: true,
      message: message || "Password reset link sent successfully.",
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: unknown) {
    let statusCode = 500;
    let message = "Unexpected server error during password reset.";
    let statusText = "Internal Server Error";

    if (axios.isAxiosError(error)) {
      statusCode = error.response?.status ?? 500;
      message =
        error.response?.data?.message ||
        error.response?.statusText ||
        error.message ||
        "Unexpected server error during password reset.";
      statusText = error.response?.statusText ?? "Internal Server Error";
    }

    if (process.env.NODE_ENV !== "production") {
      console.error("Password reset error details:", error);
    }

    return {
      success: false,
      message,
      statusCode,
      statusText,
    };
  }
}

export async function resetNewPasswordHandler({
  token,
  newPassword,
}: {
  token: string;
  newPassword: string;
}): Promise<AuthResponse> {
  try {
    const res = await axiosInstance.post("/auth/reset-password", {
      token,
      new_password: newPassword,
    });

    return {
      success: res.data.success,
      message: res.data.message,
      statusCode: res.status,
      statusText: res.statusText,
    };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Password reset failed.",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }
    return {
      success: false,
      message: "Password reset failed.",
      statusCode: 500,
      statusText: "Internal Server Error",
    };
  }
}
