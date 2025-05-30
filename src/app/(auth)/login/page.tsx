"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import {
  LoginObject,
  loginValidationSchema,
} from "@/lib/validation/login-validation";
import AuthInput from "@/components/shared/auth-input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { XCircle, Mail, Lock, Loader2, EyeOff, Eye } from "lucide-react";
import axiosInstance from "@/lib/axios-instance";
import axios from "axios";
import AuthContext from "@/context/auth-provider";

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { setIsAuthenticated, setUser, setIsAdmin, setAccessToken, user } =
    useContext(AuthContext);

  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("from") || "/";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginObject>({
    resolver: yupResolver(loginValidationSchema),
  });

  const onSubmit = async (data: LoginObject) => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const response = await axiosInstance.post("/auth/login", data, {
        withCredentials: true,
      });

      console.log("login response", response);

      const {
        success,
        user,
        message = "Login successful.",
        accessToken,
      } = response.data || {};

      if (!success || !user || !accessToken) {
        toast.error("Login Failed", {
          description:
            message || "Invalid credentials or malformed server response.",
        });
        return;
      }

      setIsAdmin(user.role === "admin");
      setIsAuthenticated(true);
      setUser(user);
      setAccessToken(accessToken);

      toast.success(message, {
        description: `Welcome back, ${user.fullName || "User"}!`,
      });

      console.log(decodeURIComponent(callbackUrl));

      router.replace("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const { response } = error;
        const status = response?.status || 500;
        const errorMsg =
          response?.data?.message ||
          response?.statusText ||
          error.message ||
          "Login failed.";

        let title = "Login Failed";
        let description = `(${status || 500}) ${errorMsg}`;

        if (status === 400) {
          title = "Invalid Request";
        } else if (status === 401) {
          title = "Unauthorized";
          description = "Invalid email or password.";
        } else if (status >= 500) {
          title = "Server Error";
          description =
            "Something went wrong on the server. Please try again later.";
        }

        toast.error(title, { description: errorMsg || description });
      } else {
        toast.error("Login Failed", {
          description: "An unexpected error occurred. Please try again.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="fixed inset-0 bg-gradient-to-br from-blue-400 to-indigo-600 opacity-80" />
      <Card className="relative w-full max-w-md mx-auto overflow-hidden rounded-xl shadow-xl border-0 bg-white/95 backdrop-blur-sm">
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-8 w-8 bg-gray-100/10 hover:bg-gray-100/20"
            onClick={() => router.push("/")}
          >
            <XCircle className="h-4 w-4 text-gray-800" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <CardHeader className="pt-8 pb-6">
          <CardTitle className="text-3xl font-bold text-center bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Welcome Back
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8">
          <div className="flex justify-center mb-8">
            <div className="relative w-[220px] h-[160px]">
              <Image
                src="/images/login-image.svg"
                alt="Login Illustration"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <AuthInput
              Icon={Mail}
              placeholder="Email Address"
              {...register("email")}
              error={errors.email?.message}
            />

            <AuthInput
              Icon={Lock}
              SuffixIcon={
                showPassword ? (
                  <Eye
                    className="h-5 w-5 cursor-pointer"
                    onClick={() => setShowPassword(false)}
                  />
                ) : (
                  <EyeOff
                    className="h-5 w-5 cursor-pointer"
                    onClick={() => setShowPassword(true)}
                  />
                )
              }
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              {...register("password")}
              error={errors.password?.message}
            />

            <div className="flex justify-end">
              <Link
                href="/reset-password"
                className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full  py-6 font-medium rounded-md transition-all duration-300 transform hover:scale-[1.02]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Or continue with
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full flex items-center justify-center gap-2 py-5 border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <Image
                src="/icons/google-icon.svg"
                alt="Google icon"
                width={18}
                height={18}
              />
              Continue with Google
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
              >
                Register Here
              </Link>
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between px-8 py-4 border-t border-gray-100 text-xs text-gray-500">
          <Link href="#" className="hover:text-gray-900 transition-colors">
            Terms and Conditions
          </Link>
          <Link href="#" className="hover:text-gray-900 transition-colors">
            Privacy Policy
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
