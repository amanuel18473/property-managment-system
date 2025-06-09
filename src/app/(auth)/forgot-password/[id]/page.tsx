"use client";

import { useState } from "react";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Lock } from "lucide-react";

import AuthInput from "@/components/shared/auth-input";
import { Button } from "@/components/ui/button";
import { resetNewPasswordHandler } from "@/services/auth/auth-service";
import { toast } from "sonner";

import { useRouter } from "next/navigation";
import { Suspense } from "react";

type NewPasswordFormData = {
  password: string;
  confirmPassword: string;
};

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords must match"),
});

export default function ResetNewPasswordPage({
  params,
}: {
  params: { token: string };
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetNewPasswordContent params={params} />
    </Suspense>
  );
}

function ResetNewPasswordContent({ params }: { params: { token: string } }) {
  const { token } = params;
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewPasswordFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: NewPasswordFormData) => {
    try {
      const result = await resetNewPasswordHandler({
        token,
        newPassword: data.password,
      });
      if (!result.success) {
        toast.error(result.message);
        return;
      }
      toast.success("Password reset successful. Please login.");
      router.replace("/login");
    } catch (err: unknown) {
      console.error("Error resetting password:", err);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-md shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4">
          Set a New Password
        </h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Enter your new password below to reset your account.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <AuthInput
            Icon={Lock}
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            id="password"
            {...register("password")}
            error={errors.password?.message}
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
          />

          <AuthInput
            Icon={Lock}
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            id="confirmPassword"
            {...register("confirmPassword")}
            error={errors.confirmPassword?.message}
            SuffixIcon={
              showConfirmPassword ? (
                <Eye
                  className="h-5 w-5 cursor-pointer"
                  onClick={() => setShowConfirmPassword(false)}
                />
              ) : (
                <EyeOff
                  className="h-5 w-5 cursor-pointer"
                  onClick={() => setShowConfirmPassword(true)}
                />
              )
            }
          />

          <Button
            type="submit"
            className="w-full py-6 font-medium rounded-md transition-all duration-300 transform hover:scale-[1.02]"
          >
            Reset Password
          </Button>
        </form>
      </div>
    </div>
  );
}
