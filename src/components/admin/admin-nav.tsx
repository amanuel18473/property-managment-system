"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Building2,
  Users,
  Wrench,
  DollarSign,
  Settings,
  LayoutDashboard,
  Truck,
  Megaphone,
  ChevronRight,
  Calendar,
  CreditCard,
  Wallet,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { useGetBookings } from "@/hooks/bookings/useBookings";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    badge: null,
  },
  {
    label: "Properties",
    icon: Building2,
    href: "/admin/properties",
    badge: "12",
  },
  {
    label: "Machineries",
    icon: Truck,
    href: "/admin/machineries",
    badge: "5",
  },
  {
    label: "Categories",
    icon: Users,
    href: "/admin/category-management",
    badge: null,
  },
  {
    label: "Agents",
    icon: Users,
    href: "/admin/agents",
    badge: "23",
  },
  {
    label: "Advertisements",
    icon: Megaphone,
    href: "/admin/advertisements",
    badge: "4",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/admin/settings",
    badge: null,
  },
];

// Nested routes example
const nestedRoutes = [
  {
    label: "Management",
    icon: Wrench,
    children: [
      { label: "Team", href: "/admin/team" },
      { label: "Roles", href: "/admin/roles" },
      { label: "Permissions", href: "/admin/permissions" },
    ],
  },
  {
    label: "Finances",
    icon: DollarSign,
    children: [
      { label: "Revenue", href: "/admin/revenue" },
      { label: "Expenses", href: "/admin/expenses" },
      { label: "Payment Methods", href: "/admin/payment-methods" },
      { label: "Reports", href: "/admin/reports" },
    ],
  },
];

export function AdminNav({ collapsed = false }) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<string[]>([]);
  const { data: bookingsData } = useGetBookings();

  const pendingBookingsCount = bookingsData?.bookings.filter(
    (booking) => booking.status.toLowerCase() === "pending"
  ).length || 0;

  const toggleSection = (label: string) => {
    setOpenSections((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <div className="py-2 px-3 space-y-6 overflow-y-scroll h-[calc(100vh-5rem)]">
      <nav className="space-y-1.5">
        <TooltipProvider delayDuration={200}>
          {routes.map((route) => {
            const isActive = pathname === route.href;
            const Icon = route.icon;

            return (
              <Tooltip key={route.href} delayDuration={300}>
                <TooltipTrigger asChild>
                  <Link
                    href={route.href}
                    className={cn(
                      "group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all hover:bg-accent",
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          "flex items-center justify-center rounded-xl p-1.5 transition-all w-9 h-9",
                          isActive
                            ? "bg-primary text-primary-foreground shadow-inner"
                            : "bg-muted/80 text-muted-foreground group-hover:bg-muted"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {!collapsed && (
                        <span className="whitespace-nowrap transition-all">
                          {route.label}
                        </span>
                      )}
                    </div>

                    {!collapsed && route.badge && (
                      <Badge
                        variant="outline"
                        className="bg-primary/5 text-primary"
                      >
                        {route.badge}
                      </Badge>
                    )}
                  </Link>
                </TooltipTrigger>
                {collapsed && (
                  <TooltipContent side="right" className="text-xs font-medium">
                    <div className="flex items-center gap-2">
                      <p>{route.label}</p>
                      {route.badge && (
                        <Badge
                          variant="outline"
                          className="h-5 bg-primary/5 text-primary"
                        >
                          {route.badge}
                        </Badge>
                      )}
                    </div>
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}

          {/* Bookings Route */}
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <Link
                href="/admin/bookings"
                className={cn(
                  "group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all hover:bg-accent",
                  pathname === "/admin/bookings"
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "flex items-center justify-center rounded-xl p-1.5 transition-all w-9 h-9",
                      pathname === "/admin/bookings"
                        ? "bg-primary text-primary-foreground shadow-inner"
                        : "bg-muted/80 text-muted-foreground group-hover:bg-muted"
                    )}
                  >
                    <Calendar className="h-5 w-5" />
                  </div>
                  {!collapsed && (
                    <span className="whitespace-nowrap transition-all">
                      Bookings
                    </span>
                  )}
                </div>

                {!collapsed && pendingBookingsCount > 0 && (
                  <Badge
                    variant="outline"
                    className="bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20"
                  >
                    {pendingBookingsCount}
                  </Badge>
                )}
              </Link>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right" className="text-xs font-medium">
                <div className="flex items-center gap-2">
                  <p>Bookings</p>
                  {pendingBookingsCount > 0 && (
                    <Badge
                      variant="outline"
                      className="h-5 bg-yellow-500/10 text-yellow-700"
                    >
                      {pendingBookingsCount}
                    </Badge>
                  )}
                </div>
              </TooltipContent>
            )}
          </Tooltip>
        </TooltipProvider>
      </nav>

      {/* Nested Routes */}
      {!collapsed && (
        <div className="space-y-1.5 pt-2">
          <div className="px-3 pb-2">
            <h3 className="text-xs uppercase font-medium text-muted-foreground tracking-wider">
              Additional
            </h3>
          </div>

          {nestedRoutes.map((section) => (
            <Collapsible
              key={section.label}
              open={openSections.includes(section.label)}
              onOpenChange={() => toggleSection(section.label)}
              className="w-full"
            >
              <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-all">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center rounded-xl p-1.5 transition-all w-9 h-9 bg-muted/80">
                    <section.icon className="h-5 w-5" />
                  </div>
                  <span>{section.label}</span>
                </div>
                <ChevronRight
                  className={cn(
                    "h-4 w-4 transition-transform duration-200",
                    openSections.includes(section.label) && "rotate-90"
                  )}
                />
              </CollapsibleTrigger>
              <CollapsibleContent className="pl-12 pr-3 space-y-1 pt-1 pb-1">
                {section.children.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block rounded-lg px-3 py-2 text-sm transition-all",
                        isActive
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      )}
    </div>
  );
}
