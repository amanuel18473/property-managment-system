"use client";

import { useState, Suspense } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { toast } from "sonner";

import { useRouter, useSearchParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import AuthInput from "@/components/shared/auth-input";
import { ShieldCheck } from "lucide-react";
import { activateAccount } from "@/services/auth/auth-service";
import {
  ActivationObject,
  activationValidationSchema,
} from "@/lib/validation/activation-validation";

export function ActivationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const searchParams = useSearchParams();
  const activationToken = searchParams.get("token");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ActivationObject>({
    resolver: yupResolver(activationValidationSchema),
    mode: "onChange",
  });

  const onSubmit = async ({ activationCode }: ActivationObject) => {
    if (!activationToken) {
      toast.error("Activation failed. Please register again.");
      router.replace("/register");
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await activateAccount(activationCode, activationToken);

      if (!result.success) {
        toast.error(result.message || "Account activation failed.");
        return;
      }

      toast.success(
        result.message || "Account activated successfully! Redirecting..."
      );
      router.replace("/login");
    } catch (error) {
      console.error("Activation error:", error);
      toast.error("Unexpected error during activation. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Activate Your Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <AuthInput
            Icon={ShieldCheck}
            placeholder="Enter your 6-digit code"
            id="activationCode"
            type="text"
            {...register("activationCode")}
            error={errors.activationCode?.message}
          />

          <Button
            type="submit"
            className="w-full  py-6 font-medium rounded-md transition-all duration-300 transform hover:scale-[1.02]"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Activating..." : "Activate Account"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export function ActivationPageWithSuspense() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ActivationPage />
    </Suspense>
  );
}

export default ActivationPageWithSuspense;
