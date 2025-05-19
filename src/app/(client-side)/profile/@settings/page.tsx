"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Settings, User, Mail, Phone, MapPin, Lock } from "lucide-react";
import { useState } from "react";

export default function SettingsPanel() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 1500);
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
              {[
                {
                  id: "fullname",
                  label: "Full Name",
                  defaultValue: "Birhan Alika",
                  icon: <User className="h-4 w-4 text-gray-400" />,
                },
                {
                  id: "email",
                  label: "Email Address",
                  defaultValue: "birhanu@gmail.com",
                  icon: <Mail className="h-4 w-4 text-gray-400" />,
                },
                {
                  id: "phone",
                  label: "Phone Number",
                  defaultValue: "0911234565",
                  icon: <Phone className="h-4 w-4 text-gray-400" />,
                },
                {
                  id: "location",
                  label: "Location",
                  defaultValue: "Addis Ababa",
                  icon: <MapPin className="h-4 w-4 text-gray-400" />,
                },
              ].map((field) => (
                <div key={field.id} className="space-y-2">
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-gray-700"
                  >
                    {field.label}
                  </label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                      {field.icon}
                    </div>
                    <Input
                      id={field.id}
                      defaultValue={field.defaultValue}
                      className="pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Security Section */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
              <Lock className="h-5 w-5 text-blue-500" aria-hidden="true" />
              <span>Security</span>
            </h3>
            <div className="space-y-4">
              {[
                {
                  id: "current-password",
                  label: "Current Password",
                  placeholder: "••••••••",
                },
                {
                  id: "new-password",
                  label: "New Password",
                  placeholder: "••••••••",
                },
                {
                  id: "confirm-password",
                  label: "Confirm New Password",
                  placeholder: "••••••••",
                },
              ].map((field) => (
                <div key={field.id} className="space-y-2">
                  <label
                    htmlFor={field.id}
                    className="block text-sm font-medium text-gray-700"
                  >
                    {field.label}
                  </label>
                  <div className="relative group">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors">
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <Input
                      id={field.id}
                      type="password"
                      placeholder={field.placeholder}
                      className="pl-10 pr-4 py-2 w-full border-gray-200 focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="border-t pt-6 flex justify-end">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="hover:bg-gray-50 transition-colors"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 hover:shadow-md flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Saving...
                </>
              ) : (
                <>
                  <Settings className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
