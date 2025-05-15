"use server";
import { axiosAuthInstance } from "@/lib/axios-instance";
import { removeAuthCookies, setAuthCookies } from "../../lib/cookie-handler";
import { RegistrationObject } from "@/lib/validation/registration-validation";
import { LoginObject } from "@/lib/validation/login-validation";
import { jwtDecode } from "jwt-decode";
import { DecodedToken, tokenNames } from "@/middleware";
import axios from "axios";

export type AuthResponse = {
  success: boolean;
  message: string;
  statusCode?: number;
  statusText?: string;
  user?: {
    _id: string;
    fullName: string;
    email: string;
    provider: string;
    role: string;
    createdAt: string;
    updatedAt: string;
  };
  accessToken?: string;
  activationToken?: string;
};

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

    const response = await axiosAuthInstance.post("/auths/login", data);
    const { success, user, accessToken, message } = response.data || {};

    if (!success || !user || !accessToken) {
      return {
        success: false,
        message: message || "Invalid credentials or malformed response.",
        statusCode: response.status ?? 401,
        statusText: response.statusText ?? "Unauthorized",
      };
    }

    let expInSeconds: number;
    try {
      const { exp } = jwtDecode<DecodedToken>(accessToken);
      expInSeconds = exp - Math.floor(Date.now() / 1000);
    } catch (err) {
      return {
        success: false,
        message: "something went wrong during login",
        statusCode: 500,
      };
    }

    await setAuthCookies(tokenNames.ACCESS_TOKEN, accessToken, {
      path: "/",
      secure: true,
      sameSite: "strict",
      maxAge: expInSeconds,
    });

    return {
      success: true,
      message: "Login successful.",
      user,
      accessToken,
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: any) {
    const statusCode = error?.response?.status ?? 500;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Unexpected server error during login.";

    if (process.env.NODE_ENV !== "production") {
      console.error("Login error details:", error);
    }

    return {
      success: false,
      message,
      statusCode,
      statusText: error?.response?.statusText ?? "Internal Server Error",
    };
  }
}

export async function registerationHandler(
  data: RegistrationObject
): Promise<AuthResponse> {
  try {
    const response = await axiosAuthInstance.post("/auths/register", data);

    const { success, message, activationToken } = response.data;

    if (!success || !activationToken) {
      return {
        success: false,
        message:
          message || "Registration failed. Invalid response from server.",
        statusCode: response.status,
        statusText: response.statusText,
      };
    }

    return {
      success: true,
      message: message || "Registration successful.",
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
    const response = await axiosAuthInstance.post("/auths/activate-user", {
      activation_code: activationCode,
      activation_token: activationToken,
    });

    console.log("Activation response:", response.data);

    return {
      success: response.data.success,
      message: response.data.message || "Account activation successful.",
      statusCode: response.status,
      statusText: response.statusText,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error?.response?.data?.message || "Activation failed",
      statusCode: error?.response?.status || 500,
      statusText: error?.response?.statusText,
    };
  }
}

export async function logoutHandler() {
  try {
    const response = await axiosAuthInstance.post("/auths/logout");
    console.log("Logout response:", response);

    if (response.status === 200) {
      await removeAuthCookies(tokenNames.ACCESS_TOKEN);
      return { success: true, message: "Logout successful" };
    }

    return {
      success: false,
      message: "Unexpected response from logout API",
      status: response.status,
    };
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || error.message || "Unknown error";

    return {
      success: false,
      message: errorMessage,
      status: error?.response?.status || 500,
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

    const response = await axiosAuthInstance.post("/auths/forget", data);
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
  } catch (error: any) {
    const statusCode = error?.response?.status ?? 500;
    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Unexpected server error during password reset.";

    if (process.env.NODE_ENV !== "production") {
      console.error("Password reset error details:", error);
    }

    return {
      success: false,
      message,
      statusCode,
      statusText: error?.response?.statusText ?? "Internal Server Error",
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
    const res = await axiosAuthInstance.post("/auths/reset-password", {
      token,
      new_password: newPassword,
    });

    return {
      success: res.data.success,
      message: res.data.message,
      statusCode: res.status,
      statusText: res.statusText,
    };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Password reset failed.",
      statusCode: error.response?.status || 500,
      statusText: error.response?.statusText,
    };
  }
}
