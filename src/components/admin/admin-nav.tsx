'use client';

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
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/useToggleThem";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    color: "text-sky-500",
  },
  {
    label: "Properties",
    icon: Building2,
    href: "/admin/properties",
    color: "text-violet-500",
  },
  {
    label: "Machineries",
    icon: Truck,
    href: "/admin/machineries",
    color: "text-blue-700",
  },
  {
    label: "Category Management",
    icon: Users,
    href: "/admin/category-management",
    color: "text-pink-700",
  },
  {
    label: "Customers",
    icon: Wrench,
    href: "/admin/customers",
    color: "text-orange-700",
  },
  {
    label: "Notification",
    icon: DollarSign,
    href: "/admin/notification",
    color: "text-emerald-500",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/admin/settings",
  },
];

export function AdminNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-4 py-4">
      <div className="px-3 py-2">
        <div className="flex items-center justify-between mb-2 px-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Admin Panel
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-accent"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
        <div className="space-y-1">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "group flex items-center rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                pathname === route.href ? "bg-accent" : "transparent"
              )}
            >
              <route.icon className={cn("mr-2 h-4 w-4", route.color)} />
              {route.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
} 