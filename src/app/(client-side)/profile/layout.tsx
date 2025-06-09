"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Clock, Bell, LogOut, Settings, ChevronRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";
import { useNotificationStore } from "@/stores/notificationStore";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { notificationService } from "@/services/notificationService";

export default function ProfilePage({
  profile,
  history,
  notification,
  settings,
}: {
  profile: React.ReactNode;
  history: React.ReactNode;
  notification: React.ReactNode;
  settings: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<
    "history" | "notifications" | "settings"
  >("settings");
  const handleLogout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationService.getUserNotifications(),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <ProtectedRoute>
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
            {profile}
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
            </div>

            <div className="border-t"></div>

            <Button
              variant="destructive"
              onClick={() =>
                handleLogout(() => router.replace("login?from=profile"))
              }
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
            : settings}
        </div>
      </div>
    </ProtectedRoute>
  );
}
