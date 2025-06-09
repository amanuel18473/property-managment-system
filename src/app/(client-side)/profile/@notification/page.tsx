"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CheckCircle,
  Clock,
  XCircle,
  CheckCheck,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  Mail,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notificationService } from "@/services/notification-service";
import { formatDistanceToNow } from "date-fns";

const iconMap = {
  booking: <CheckCircle className="text-emerald-600 w-5 h-5" />,
  pending: <Clock className="text-amber-500 w-5 h-5" />,
  rejected: <XCircle className="text-rose-500 w-5 h-5" />,
};

export type NotificationType = "booking" | "pending" | "rejected";

export interface NotificationItem {
  _id: string;
  user: string;
  recipientType: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function NotificationPage() {
  const [filter, setFilter] = useState<NotificationType | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: notifications = [], isLoading, error } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationService.getUserNotifications(),
  });

  const markAsReadMutation = useMutation({
    mutationFn: (notificationId: string) => notificationService.markAsRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const toggleExpand = (id: string) => {
    const notification = notifications.find(n => n._id === id);
    if (notification && !notification.isRead) {
      markAsReadMutation.mutate(id);
    }
    setExpandedId(expandedId === id ? null : id);
  };

  const handleMarkAsRead = (notificationId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card expansion
    markAsReadMutation.mutate(notificationId);
  };

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
  };

  const filteredNotifications = notifications.filter(
    (n) =>
      (filter === "all" || n.type === filter) &&
      (n.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (isLoading) {
    return (
      <Card className="w-full px-3 pt-0 h-screen md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full px-3 pt-0 h-screen md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-center h-full text-red-600">
          Error loading notifications
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full px-3 pt-0 h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg border border-gray-100">
      {/* Header */}
      <div className="p-4 mt-3 border-b bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <span>Notifications</span>
            <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700">
              {filteredNotifications.length}
            </Badge>
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllAsRead}
            disabled={notifications.every((n) => n.isRead) || markAllAsReadMutation.isPending}
            className="text-blue-600 hover:bg-blue-50"
          >
            <CheckCheck className="h-4 w-4 mr-1" />
            <span className="text-xs">
              {markAllAsReadMutation.isPending ? "Marking..." : "Mark All Read"}
            </span>
          </Button>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notifications..."
              className="pl-10 pr-10 py-2 text-sm bg-gray-50 border-gray-200 focus:bg-white"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex gap-1">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className={`text-xs px-2 py-1 ${
                filter === "all" ? "bg-blue-500 text-white" : ""
              }`}
            >
              All
            </Button>
            <Button
              variant={filter === "booking" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("booking")}
              className={`text-xs px-2 py-1 ${
                filter === "booking" ? "bg-green-500 text-white" : ""
              }`}
            >
              Bookings
            </Button>
            <Button
              variant={filter === "pending" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("pending")}
              className={`text-xs px-2 py-1 ${
                filter === "pending" ? "bg-yellow-500 text-white" : ""
              }`}
            >
              Pending
            </Button>
            <Button
              variant={filter === "rejected" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("rejected")}
              className={`text-xs px-2 py-1 ${
                filter === "rejected" ? "bg-red-500 text-white" : ""
              }`}
            >
              Rejected
            </Button>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <ScrollArea className="h-[calc(100vh-200px)] px-4 py-2">
        {filteredNotifications.length > 0 ? (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <NotificationCard
                key={notification._id}
                notification={notification}
                expanded={expandedId === notification._id}
                onToggle={() => toggleExpand(notification._id)}
                onMarkAsRead={(e) => handleMarkAsRead(notification._id, e)}
                isMarkingAsRead={markAsReadMutation.isPending && markAsReadMutation.variables === notification._id}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
            <Mail className="h-12 w-12 mb-4 opacity-20" />
            <p className="text-lg font-medium">No notifications found</p>
            <p className="text-sm">
              {searchTerm ? "Try a different search term" : "You're all caught up!"}
            </p>
          </div>
        )}
      </ScrollArea>
    </Card>
  );
}

function NotificationCard({
  notification,
  expanded,
  onToggle,
  onMarkAsRead,
  isMarkingAsRead,
}: {
  notification: NotificationItem;
  expanded: boolean;
  onToggle: () => void;
  onMarkAsRead: (e: React.MouseEvent) => void;
  isMarkingAsRead: boolean;
}) {
  const { title, message, type, createdAt, isRead } = notification;

  const statusColors = {
    booking: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    rejected: "bg-red-100 text-red-800",
  };

  return (
    <Card
      className={`p-3 rounded-lg border transition-all duration-300 ease-in-out hover:shadow-md cursor-pointer ${
        !isRead ? "border-l-4 border-l-blue-500" : "border-gray-200"
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2 rounded-full ${
            type === "booking"
              ? "bg-emerald-50"
              : type === "pending"
              ? "bg-amber-50"
              : "bg-rose-50"
          }`}
        >
          {iconMap[type as keyof typeof iconMap]}
        </div>

        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-1">
            <div className="font-medium text-gray-900 flex items-center gap-2">
              {title}
              {!isRead && (
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              )}
            </div>
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
            </span>
          </div>

          {/* Message */}
          <p className="text-gray-700 leading-relaxed">{message}</p>

          {/* Status Badge */}
          <div className="mt-2 flex items-center justify-between">
            <Badge className={`text-xs ${statusColors[type as keyof typeof statusColors]}`}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Badge>
            <button
              className="text-xs text-blue-600 flex items-center gap-1"
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
            >
              {expanded ? (
                <>
                  <ChevronUp className="h-3 w-3" /> Hide Details
                </>
              ) : (
                <>
                  <ChevronDown className="h-3 w-3" /> Show Details
                </>
              )}
            </button>
          </div>

          {/* Expandable Details */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-2 text-sm text-gray-600 pt-2 border-t border-gray-100"
              >
                <div className="flex justify-between items-center">
                  <span>Created: {new Date(createdAt).toLocaleString()}</span>
                  {!isRead && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={onMarkAsRead}
                      disabled={isMarkingAsRead}
                      className="text-xs text-blue-600 hover:bg-blue-50"
                    >
                      {isMarkingAsRead ? (
                        <>
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600 mr-1"></div>
                          Marking...
                        </>
                      ) : (
                        <>
                          <CheckCheck className="h-3 w-3 mr-1" />
                          Mark as read
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
}
