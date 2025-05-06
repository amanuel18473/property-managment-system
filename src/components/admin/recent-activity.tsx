"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  Clock,
  DollarSign,
  FileText,
  Home,
  MessageSquare,
  UserPlus,
} from "lucide-react";

const activities = [
  {
    id: 1,
    type: "new_tenant",
    description: "New tenant registration completed",
    user: "John Doe",
    time: "2 hours ago",
    initials: "JD",
    amount: "$1,200",
    icon: UserPlus,
  },
  {
    id: 2,
    type: "payment",
    description: "Monthly rent payment received",
    user: "Sarah Smith",
    time: "4 hours ago",
    initials: "SS",
    amount: "$1,500",
    icon: DollarSign,
  },
  {
    id: 3,
    type: "maintenance",
    description: "HVAC maintenance request submitted",
    user: "Mike Johnson",
    time: "6 hours ago",
    initials: "MJ",
    amount: "$250",
    icon: Home,
  },
  {
    id: 4,
    type: "property",
    description: "New property listing added",
    user: "Admin",
    time: "1 day ago",
    initials: "AD",
    amount: "$2,500",
    icon: FileText,
  },
  {
    id: 5,
    type: "message",
    description: "New maintenance inquiry received",
    user: "Emily Brown",
    time: "1 day ago",
    initials: "EB",
    amount: null,
    icon: MessageSquare,
  },
];

const activityTypeStyles = {
  new_tenant: "bg-blue-100 text-blue-800",
  payment: "bg-green-100 text-green-800",
  maintenance: "bg-orange-100 text-orange-800",
  property: "bg-purple-100 text-purple-800",
  message: "bg-gray-100 text-gray-800",
};

export function RecentActivity() {
  return (
    <ScrollArea className="h-[350px]">
      <div className="space-y-6">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="flex items-start">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10">
                  {activity.initials}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1 flex-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium leading-none">
                      {activity.user}
                    </p>
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-xs",
                        activityTypeStyles[
                          activity.type as keyof typeof activityTypeStyles
                        ]
                      )}
                    >
                      {activity.type.replace("_", " ")}
                    </Badge>
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {activity.time}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  {activity.amount && (
                    <span className="text-sm font-medium text-green-600">
                      {activity.amount}
                    </span>
                  )}
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Icon className="h-3 w-3 mr-1" />
                  {activity.type === "payment"
                    ? "Payment"
                    : activity.type === "maintenance"
                    ? "Maintenance"
                    : activity.type === "property"
                    ? "Property"
                    : activity.type === "message"
                    ? "Message"
                    : "Tenant"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ScrollArea>
  );
}
