"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { Settings, User, Mail, Phone, Lock } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useAuthStore } from "@/stores/authStore";

const personalInfoSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Full name can only contain letters and spaces"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
  phoneNumber: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .regex(/^\+?[\d\s\-\(\)]+$/, "Please enter a valid phone number"),
});

const passwordSchema = z
  .object({
    oldPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    passwordConfirm: z.string(),
  })
  .refine((data) => data.newPassword === data.passwordConfirm, {
    message: "Passwords don't match",
    path: ["passwordConfirm"],
  });

export default function SettingsPanel() {
  const user = useAuthStore((state) => state.user);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const changePassword = useAuthStore((state) => state.updatePassword);

  const [isSaving, setIsSaving] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const {
    register: registerPersonalInfo,
    handleSubmit: handleSubmitPersonalInfo,
    formState: { errors: personalInfoErrors },
  } = useForm({
    defaultValues: {
      fullName: user?.fullName || "",
      email: user?.email || "",
      phoneNumber: user?.phoneNumber || "",
    },
    resolver: zodResolver(personalInfoSchema),
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors },
  } = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      passwordConfirm: "",
    },
    resolver: zodResolver(passwordSchema),
  });

  const ErrorMessage = ({ error }: { error?: string }) => {
    if (!error) return null;
    return (
      <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
    );
  };

  const onProfileSave = async (data: any) => {
    setIsSaving(true);
    await updateProfile(data);
    setIsSaving(false);
  };

  const onPasswordSave = async (data: any) => {
    setIsChangingPassword(true);
    await changePassword({
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    });
    setIsChangingPassword(false);
  };

  return (
    <Card className="w-full px-3 pt-0 h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="space-y-6 p-4 md:p-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Settings className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <span>Account Settings</span>
          </h2>
        </div>

        {/* Form Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Personal Info Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <User className="h-5 w-5 text-blue-500" aria-hidden="true" />
              <span>Personal Information</span>
            </h3>
            <div className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <User className="h-4 w-4" />
                  </div>
                  <Input
                    id="fullName"
                    type="text"
                    {...registerPersonalInfo("fullName")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      personalInfoErrors?.fullName
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                <ErrorMessage error={personalInfoErrors?.fullName?.message} />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <Input
                    id="email"
                    type="email"
                    disabled
                    {...registerPersonalInfo("email")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      personalInfoErrors?.email
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                <ErrorMessage error={personalInfoErrors?.email?.message} />
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    {...registerPersonalInfo("phoneNumber")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      personalInfoErrors?.phoneNumber
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                <span className="text-xs text-gray-500 italic">
                  Must start with +251
                </span>
                <ErrorMessage
                  error={personalInfoErrors?.phoneNumber?.message}
                />
              </div>
            </div>

            {/* Save Profile Button */}
            <div className="pt-4">
              <Button
                onClick={handleSubmitPersonalInfo(onProfileSave)}
                disabled={isSaving}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                    Saving Profile...
                  </>
                ) : (
                  <>
                    <User className="h-4 w-4" />
                    Save Profile Changes
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Security Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <Lock className="h-5 w-5 text-blue-500" aria-hidden="true" />
              <span>Security</span>
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="oldPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  Current Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <Input
                    id="oldPassword"
                    type="password"
                    placeholder="Enter current password"
                    {...registerPassword("oldPassword")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      passwordErrors.oldPassword
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                {passwordErrors.oldPassword && (
                  <p className="text-sm text-red-600">
                    {passwordErrors.oldPassword.message}
                  </p>
                )}
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  New Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    {...registerPassword("newPassword")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      passwordErrors.newPassword
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                {passwordErrors.newPassword && (
                  <p className="text-sm text-red-600">
                    {passwordErrors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label
                  htmlFor="passwordConfirm"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm New Password
                </label>
                <div className="relative group">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <Input
                    id="passwordConfirm"
                    type="password"
                    placeholder="Confirm new password"
                    {...registerPassword("passwordConfirm")}
                    className={`pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300 ${
                      passwordErrors.passwordConfirm
                        ? "border-red-300 focus:border-red-400 focus:ring-red-200"
                        : ""
                    }`}
                  />
                </div>
                {passwordErrors.passwordConfirm && (
                  <p className="text-sm text-red-600">
                    {passwordErrors.passwordConfirm.message}
                  </p>
                )}
              </div>
            </div>

            {/* Change Password Button */}
            <div className="pt-4">
              <Button
                onClick={handleSubmitPassword(onPasswordSave)}
                disabled={isChangingPassword}
                variant="outline"
                className="w-full border-orange-200 text-orange-700 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isChangingPassword ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-orange-600 border-t-transparent rounded-full"></span>
                    Changing Password...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Change Password
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>

        <div className=" self-end bg-gray-50 p-4 rounded-lg border border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Password Requirements:
          </h4>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• At least 8 characters long</li>
            <li>• Contains at least one uppercase letter</li>
            <li>• Contains at least one lowercase letter</li>
            <li>• Contains at least one number</li>
          </ul>
        </div>
      </div>
    </Card>
  );
}
