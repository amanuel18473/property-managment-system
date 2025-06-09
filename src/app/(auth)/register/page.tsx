"use client";

import Image from "next/image";
import { XCircle, Mail, Lock, User, EyeOff, Eye } from "lucide-react";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import AuthInput from "@/components/shared/auth-input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  RegistrationObject,
  registrationValidationSchema,
} from "@/lib/validation/registration-validation";
import { toast } from "sonner";

import { registerationHandler } from "@/services/auth/auth-service";
import { useRouter } from "next/navigation";
import { handleApiError } from "@/lib/handleApiError";

function RegistrationPageContent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegistrationObject>({
    resolver: yupResolver(registrationValidationSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: RegistrationObject) => {
    setIsSubmitting(true);

    try {
      const result = await registerationHandler(data);
      console.log("Registration result:", result);

      if (!result.success) {
        toast.error("Registration Failed", {
          description:
            result.message || "Please verify your details and try again.",
        });
        return;
      }

      if (!result.activationToken) {
        toast.error("Unexpected Error", {
          description:
            "Could not retrieve activation token. Try registering again.",
        });

        router.replace("/register");
        return;
      }

      toast.success("Registration Successful", {
        description:
          result.message || "Please check your email to activate your account.",
        className: "bg-green-100 border-l-4 border-green-500 text-green-900",
        descriptionClassName: "text-sm text-green-700",
      });

      router.push(
        `/activate-account?token=${encodeURIComponent(result.activationToken)}`
      );
    } catch (error) {
      handleApiError(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Suspense fallback={null}>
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

          <CardHeader className="pt-8 pb-6">
            <CardTitle className="text-3xl font-bold text-center">
              Register
            </CardTitle>
          </CardHeader>

          <CardContent className="px-8">
            <div className="flex justify-center mb-8">
              <div className="relative w-[220px] h-[160px]">
                <Image
                  src="/images/signup-image.svg"
                  alt="register-bg"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <AuthInput
                Icon={User}
                placeholder="Full Name"
                id="firstName"
                type="text"
                {...register("fullName")}
                error={errors.fullName?.message}
              />

              <AuthInput
                Icon={Mail}
                placeholder="Email Address"
                id="email"
                type="email"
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

              <AuthInput
                Icon={Lock}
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
                placeholder="Confirm Password"
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                {...register("confirmPassword")}
                error={errors.confirmPassword?.message}
              />

              <Button
                type="submit"
                className="w-full  py-6 font-medium rounded-md transition-all duration-300 transform hover:scale-[1.02]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registering..." : "Register"}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">
                    Or register with
                  </span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full flex items-center justify-center gap-2 py-5 border-gray-300 hover:bg-gray-50"
                onClick={() => {
                  // Google auth logic would go here
                  console.log("Google auth clicked");
                }}
              >
                <Image
                  src="/icons/google-icon.svg"
                  alt="google"
                  width={18}
                  height={18}
                />
                Continue with Google
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?
                <Link
                  href="login"
                  className="ml-1 font-medium text-blue-500 hover:text-blue-700"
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
    </Suspense>
  );
}

export default function RegistrationWithSuspense() {
  return (
    <Suspense fallback={null}>
      <RegistrationPageContent />
    </Suspense>
  );
}
