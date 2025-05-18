"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  Bell,
  Edit2,
  Mail,
  Phone,
  MapPin,
  LogOut,
  Settings,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage({
  history,
  notification,
  settings,
  help,
}: {
  history: React.ReactNode;
  notification: React.ReactNode;
  settings: React.ReactNode;
  help: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<string>("history");

  return (
    <div className="flex flex-col md:flex-row gap-6 bg-gradient-to-br from-blue-50 to-gray-50 min-h-screen">
      <div
        className={cn(
          "sticky top-0 z-10 md:hidden w-full bg-white p-4 pt-0 transition-shadow duration-300"
        )}
      >
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold text-blue-700">My Profile</h1>
          <Button size="icon" variant="ghost">
            <Settings className="size-4 text-gray-600" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 p-2  md:p-2  w-full mt-1  pt-1  md:pt-1  md:mt-1  ">
        <Card className="w-full space-y-1  md:w-1/4 p-6 shadow-lg border border-gray-100 bg-white rounded-xl transition-all duration-300 hover:shadow-xl">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="relative group">
              <Avatar className="size-36 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-105">
                <AvatarImage
                  src="/profile.jpg"
                  alt="Profile"
                  className="object-cover"
                />
                <AvatarFallback className="bg-blue-200 text-blue-700 text-3xl font-extrabold">
                  HG
                </AvatarFallback>
              </Avatar>
              <div className="absolute bottom-3 right-3 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-md"></div>

              <Button
                size="icon"
                className="absolute bottom-2 right-2 size-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all duration-300 border-2 border-white"
              >
                <Edit2 className="size-4" />
              </Button>
            </div>

            <div className="space-y-1 w-full">
              <h2 className="text-xl font-extrabold text-gray-900 mb-1 tracking-tight">
                Haile G/Silase
              </h2>

              <div className="space-y-1 text-sm">
                <div className="flex  items-center gap-3 p-1.5 rounded-lg hover:bg-blue-50 transition-colors group">
                  <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
                    <MapPin className="size-3.5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Addis Ababa</span>
                </div>

                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
                  <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
                    <Mail className="size-3.5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">
                    haileg@gmail.com
                  </span>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-blue-50 transition-colors group">
                  <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
                    <Phone className="size-3.5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">0911234565</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t"></div>

          <div className="flex flex-col gap-1.5 w-full bg-transparent">
            <Button
              variant="outline"
              onClick={() => setActiveTab("history")}
              className={cn(
                "w-full justify-start p-4 rounded-xl flex items-center gap-4 transition-all duration-200 ",
                activeTab === "history"
                  ? "bg-blue-500 hover:bg-blue-600 text-white hover:text-white"
                  : "bg-white hover:bg-blue-50 text-gray-700"
              )}
            >
              <span className="flex items-center gap-3">
                <Clock className={cn("size-4")} />
                History
              </span>
              <ChevronRight className="ml-auto h-5 w-5 opacity-70" />
            </Button>

            <Button
              variant="outline"
              onClick={() => setActiveTab("notifications")}
              className={cn(
                "w-full justify-start p-4 rounded-xl flex items-center gap-4 transition-all duration-200 ",
                activeTab === "notifications"
                  ? "bg-blue-500 hover:bg-blue-600 text-white hover:text-white"
                  : "bg-white hover:bg-blue-50 text-gray-700"
              )}
            >
              <span className="flex items-center gap-3">
                <Bell
                  className={cn(
                    "size-4",
                    activeTab === "notifications"
                      ? "text-white"
                      : "text-blue-500"
                  )}
                />
                Notifications
              </span>
              <Badge className="ml-auto bg-red-500 text-white px-2 py-0.5 rounded-full text-xs shadow">
                3
              </Badge>
            </Button>

            <Button
              variant="outline"
              onClick={() => setActiveTab("settings")}
              className={cn(
                "w-full justify-start p-4 rounded-xl flex items-center gap-4 transition-all duration-200 ",
                activeTab === "settings"
                  ? "bg-blue-500 hover:bg-blue-600 text-white hover:text-white"
                  : "bg-white hover:bg-blue-50 text-gray-700"
              )}
            >
              <span className="flex items-center gap-3">
                <Settings className={cn("size-4")} />
                Settings
              </span>
              <ChevronRight className="ml-auto h-5 w-5 opacity-70" />
            </Button>

            <Button
              variant="outline"
              onClick={() => setActiveTab("help")}
              className={cn(
                "w-full justify-start p-4 rounded-xl flex items-center gap-4 transition-all duration-200 ",
                activeTab === "help"
                  ? "bg-blue-500 hover:bg-blue-600 text-white hover:text-white"
                  : "bg-white hover:bg-blue-50 text-gray-700"
              )}
            >
              <span className="flex items-center gap-3">
                <HelpCircle className="size-4 text-blue-500" />
                Help & Support
              </span>
              <ChevronRight className="ml-auto size-4 opacity-70" />
            </Button>
          </div>

          <div className="border-t"></div>

          <Button
            variant="destructive"
            className="w-full flex items-center justify-center"
          >
            <LogOut className="size-4" />
            <span>Sign Out</span>
          </Button>
        </Card>

        {activeTab === "history"
          ? history
          : activeTab === "notifications"
          ? notification
          : activeTab === "settings"
          ? settings
          : help}
      </div>
    </div>
  );
}
