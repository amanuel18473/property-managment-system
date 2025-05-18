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


const iconMap = {
  approved: <CheckCircle className="text-emerald-600 w-5 h-5" />,
  pending: <Clock className="text-amber-500 w-5 h-5" />,
  declined: <XCircle className="text-rose-500 w-5 h-5" />,
};

export type NotificationStatus = "approved" | "pending" | "declined";

export interface NotificationItem {
  id: string;
  message: string;
  status: NotificationStatus;
  timeAgo: string;
  isNew: boolean;
  orderNumber?: string;
  details?: string; // New expandable content
}

export const demoNotifications: NotificationItem[] = [
  {
    id: "1",
    message: "Your payment has been approved.",
    status: "approved",
    timeAgo: "3 min ago",
    isNew: true,
    orderNumber: "TRI123456",
    details:
      "Payment confirmed for 2 excavators. Delivery scheduled in 2 days.",
  },
  {
    id: "2",
    message: "Payment pending. Please wait.",
    status: "pending",
    timeAgo: "15 min ago",
    isNew: true,
    orderNumber: "TRI789012",
    details: "Awaiting bank confirmation. Expected resolution in 24 hours.",
  },
  {
    id: "3",
    message: "Payment approved successfully.",
    status: "approved",
    timeAgo: "8 hrs ago",
    isNew: false,
    orderNumber: "TRI345678",
    details: "Order #TRI345678 for bulldozer has been processed.",
  },
];

export default function NotificationPage() {
  const [notifications, setNotifications] = useState(demoNotifications);
  const [filter, setFilter] = useState<NotificationStatus | "all">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredNotifications = notifications.filter(
    (n) =>
      (filter === "all" || n.status === filter) &&
      (n.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isNew: false })));
  };

  return (
    <Card className="w-full px-3 pt-0  h-screen overflow-y-scroll md:w-3/4 flex flex-col bg-white rounded-xl shadow-lg  border border-gray-100">
      {/* Header */}
      <div className="p-4 mt-3 border-b bg-white sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Bell className="h-5 w-5 text-blue-600" />
            <span>Notifications</span>
            <Badge
              variant="secondary"
              className="ml-2 bg-blue-100 text-blue-700"
            >
              {filteredNotifications.length}
            </Badge>
          </h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllAsRead}
            disabled={notifications.every((n) => !n.isNew)}
            className="text-blue-600 hover:bg-blue-50"
          >
            <CheckCheck className="h-4 w-4 mr-1" />
            <span className="text-xs">Mark All Read</span>
          </Button>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search messages or order numbers..."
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
              variant={filter === "approved" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("approved")}
              className={`text-xs px-2 py-1 ${
                filter === "approved" ? "bg-green-500 text-white" : ""
              }`}
            >
              Approved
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
              variant={filter === "declined" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("declined")}
              className={`text-xs px-2 py-1 ${
                filter === "declined" ? "bg-red-500 text-white" : ""
              }`}
            >
              Declined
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
                key={notification.id}
                notification={notification}
                expanded={expandedId === notification.id}
                onToggle={() => toggleExpand(notification.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 py-12">
            <Mail className="h-12 w-12 mb-4 opacity-20" />
            <p className="text-lg font-medium">No notifications found</p>
            <p className="text-sm">
              {searchTerm
                ? "Try a different search term"
                : "You're all caught up!"}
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
}: {
  notification: NotificationItem;
  expanded: boolean;
  onToggle: () => void;
}) {
  const { message, status, timeAgo, orderNumber, details } = notification;

  const statusColors = {
    approved: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    declined: "bg-red-100 text-red-800",
  };

  return (
    <Card
      className={`p-3 rounded-lg border transition-all duration-300 ease-in-out hover:shadow-md cursor-pointer ${
        notification.isNew ? "border-l-4 border-l-blue-500" : "border-gray-200"
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3">
        <div
          className={`p-2 rounded-full ${
            status === "approved"
              ? "bg-emerald-50"
              : status === "pending"
              ? "bg-amber-50"
              : "bg-rose-50"
          }`}
        >
          {iconMap[status]}
        </div>

        <div className="flex-1">
          {/* Header */}
          <div className="flex justify-between items-start mb-1">
            <div className="font-medium text-gray-900 flex items-center gap-2">
              {orderNumber && (
                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                  #{orderNumber}
                </span>
              )}
              {notification.isNew && (
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              )}
            </div>
            <span className="text-xs text-gray-500">{timeAgo}</span>
          </div>

          {/* Message */}
          <p className="text-gray-700 leading-relaxed">{message}</p>

          {/* Status Badge */}
          <div className="mt-2 flex items-center justify-between">
            <Badge className={`text-xs ${statusColors[status]}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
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
                {details || "No additional details available."}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Card>
  );
}
