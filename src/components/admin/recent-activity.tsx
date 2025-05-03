'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    type: "new_tenant",
    description: "New tenant registered",
    user: "John Doe",
    time: "2 hours ago",
    initials: "JD",
  },
  {
    id: 2,
    type: "payment",
    description: "Rent payment received",
    user: "Sarah Smith",
    time: "4 hours ago",
    initials: "SS",
  },
  {
    id: 3,
    type: "maintenance",
    description: "New maintenance request",
    user: "Mike Johnson",
    time: "6 hours ago",
    initials: "MJ",
  },
  {
    id: 4,
    type: "property",
    description: "New property added",
    user: "Admin",
    time: "1 day ago",
    initials: "AD",
  },
];

const activityTypeStyles = {
  new_tenant: "bg-blue-100 text-blue-800",
  payment: "bg-green-100 text-green-800",
  maintenance: "bg-orange-100 text-orange-800",
  property: "bg-purple-100 text-purple-800",
};

export function RecentActivity() {
  return (
    <ScrollArea className="h-[350px]">
      <div className="space-y-8">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center">
            <Avatar className="h-9 w-9">
              <AvatarFallback className="bg-primary/10">
                {activity.initials}
              </AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium leading-none">{activity.user}</p>
                <Badge
                  variant="secondary"
                  className={cn(
                    "text-xs",
                    activityTypeStyles[activity.type as keyof typeof activityTypeStyles]
                  )}
                >
                  {activity.type.replace("_", " ")}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{activity.description}</p>
            </div>
            <div className="ml-auto font-medium text-sm text-muted-foreground">
              {activity.time}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
} 