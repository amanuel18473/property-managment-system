"use client";
import { XCircle, Mail, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as yup from "yup";

import AuthInput from "@/components/shared/auth-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { forgotPasswordHandler } from "@/services/auth/auth-service";
import { toast } from "sonner";
import { Suspense } from "react";

type resetPasswordObject = {
  email: string;
};

const resetPasswordValidationSchema: yup.ObjectSchema<resetPasswordObject> = yup
  .object()
  .shape({
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
  });

export function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(resetPasswordValidationSchema),
  });

  const resetPassword = async (data: resetPasswordObject) => {
    try {
      const response = await forgotPasswordHandler(data);

      if (!response.success) {
        toast.error(response.message || " Failed to reset password");
        console.warn("Reset password failed:", response);
        return;
      }

      toast.success(response.message || " Reset link sent to your email");
      console.log(" Reset password request:", data);
      // navigate to next page
      return;
    } catch (error: unknown) {
      console.error(" Unexpected error during password reset:", error);
      if (error instanceof Error) {
        toast.error(error.message || "An unexpected error occurred");
      } else {
        toast.error("An unexpected error occurred");
      }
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
          >
            <XCircle className="h-4 w-4 text-gray-800" />
            <span className="sr-only">Close</span>
          </Button>
        </div>

        <Link
          href="/login"
          className="absolute top-4 left-4 flex items-center text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span className="text-sm">Back to Login</span>
        </Link>

        <CardHeader className="pt-8 pb-6">
          <CardTitle className="text-3xl font-bold text-center">
            Forgot Password
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8">
          <div className="flex justify-center mb-8">
            <div className="relative w-[220px] h-[160px]">
              <Image
                src="/images/login-image.svg"
                alt="login-bg"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-center mb-6">
            <p className="text-gray-600">
              Enter your email address and we&apos;ll send you instructions to
              reset your password.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(resetPassword)}>
            <AuthInput
              Icon={Mail}
              placeholder="Email Address"
              id="email"
              type="email"
              {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
              error={errors.email?.message}
            />

            <Button
              type="submit"
              className="w-full  py-6 font-medium rounded-md transition-all duration-300 transform hover:scale-[1.02]"
            >
              Send Reset Link
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Remember your password?{" "}
              <Link
                href="/login"
                className="font-medium text-blue-500 hover:text-blue-700"
              >
                Login Here
              </Link>
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex justify-between px-8 py-4 border-t border-gray-100 text-xs text-gray-500">
          <Link href="#" className="hover:text-gray-900">
            Terms and condition
          </Link>
          <Link href="#" className="hover:text-gray-900">
            Privacy Policy
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}

export default function ForgotPasswordPageWithSuspense() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordPage />
    </Suspense>
  );
}
