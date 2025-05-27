"use server";
import axiosInstance from "@/lib/axios-instance";
import { RegistrationObject } from "@/lib/validation/registration-validation";
import { LoginObject } from "@/lib/validation/login-validation";
import axios from "axios";
import { User } from "@/types/user.type";
import { cookies } from "next/headers";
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
    // const response = await axiosInstance.get("auths/get-profile", {
    //   headers: {
    //     Authorization: `Bearer ${accessToken}`,
    //   },
    // });
    const response = await axiosInstance.get("auths/get-profile");

    const { data, status, message } = response.data || {};
    if (data.user) {
      return {
        status: status,
        success: true,
        message: message || "Profile fetched successfully.",
        statusCode: response.status,
        statusText: response.statusText,
        user: data.user,
      };
    } else {
      return {
        status: status,
        success: false,
        message: message || "Profile fetch failed.",
        statusCode: response.status,
        statusText: response.statusText,
      };
    }
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message: error.response?.data?.message || "Profile fetch failed.",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }

    return {
      success: false,
      message: "Profile fetch failed.",
      statusCode: 500,
      statusText: "Internal Server Error",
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

    const response = await axiosInstance.post("/auths/login", data);

    console.log(
      "header value",
      axiosInstance.defaults.headers.common["Authorization"]
    );

    // console.log("login response", response);

    // console.log("login response", response.data);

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

    // const setCookieHeader = response.headers["set-cookie"];

    // if (setCookieHeader) {
    //   const cookieStore = await cookies(); // this works in server components & actions

    //   for (const cookieString of setCookieHeader) {
    //     const [nameValue, ...directives] = cookieString.split(";"); // ex: Access_Token=xyz
    //     const [name, value] = nameValue.split("=");

    //     // Optionally extract directives like Max-Age, Path, etc.
    //     const options: any = {
    //       httpOnly: true,
    //       path: "/",
    //     };

    //     for (const directive of directives) {
    //       const [key, val] = directive.trim().split("=");

    //       switch (key.toLowerCase()) {
    //         case "path":
    //           options.path = val || "/";
    //           break;
    //         case "httponly":
    //           options.httpOnly = true;
    //           break;
    //         case "secure":
    //           options.secure = true;
    //           break;
    //         case "samesite":
    //           options.sameSite = val;
    //           break;
    //         case "max-age":
    //           options.maxAge = parseInt(val);
    //           break;
    //         case "expires":
    //           options.expires = new Date(val);
    //           break;
    //         default:
    //           break;
    //       }
    //     }

    //     cookieStore.set(name.trim(), value.trim(), options);
    //   }
    // }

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
    const response = await axiosInstance.post("/auths/register", data);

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
    const response = await axiosInstance.post("/auths/activate-user", {
      activation_code: activationCode,
      activation_token: activationToken,
    });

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

export async function logoutHandler() {
  try {
    console.log("logout handler is called");
    const response = await axiosInstance.get("/auths/logout");
    console.log("Logout response data:", response.data);

    if (response.status === 200) {
      return response.data;
    } else {
      return { ...response.data };
    }
  } catch (error: unknown) {
    console.log("logoutHandler error", error);
    if (axios.isAxiosError(error)) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          error.response?.statusText ||
          error.message ||
          "Unknown error",
        statusCode: error.response?.status || 500,
        statusText: error.response?.statusText,
      };
    }

    return {
      success: false,
      message: "Unknown error",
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

    const response = await axiosInstance.post("/auths/forget", data);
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
    const res = await axiosInstance.post("/auths/reset-password", {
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
