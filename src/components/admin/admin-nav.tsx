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
  UserCog,
  Shield,
  Key,
  UserPlus,
  FileText,
  HelpCircle,
  Info,
  ImageIcon,
  Star,
  Briefcase,
  Share2,
  Share,
  PenLine,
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
  },
  {
    label: "Machineries",
    icon: Truck,
    href: "/admin/machineries",
  },
  {
    label: "Categories",
    icon: Users,
    href: "/admin/category-management",
    badge: null,
  },
  {
    label: "Advertisements",
    icon: Megaphone,
    href: "/admin/advertisements",
  },
  {
    label: "Bookings",
    icon: Calendar,
    href: "/admin/bookings",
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
      { label: "Team", href: "/admin/team", icon: UserCog },
      { label: "Roles", href: "/admin/roles", icon: Shield },
      { label: "Permissions", href: "/admin/permissions", icon: Key },
      { label: "Agents", href: "/admin/agents", icon: UserPlus },
    ],
  },
  {
    label: "Finances",
    icon: DollarSign,
    children: [
      { label: "Revenue", href: "/admin/revenue", icon: CreditCard },
      { label: "Expenses", href: "/admin/expenses", icon: Wallet },
      {
        label: "Payment Methods",
        href: "/admin/payment-methods",
        icon: CreditCard,
      },
      { label: "Reports", href: "/admin/reports", icon: FileText },
    ],
  },
  {
    label: "Site Content",
    icon: FileText,
    children: [
      {
        label: "Hero Content",
        href: "/admin/hero",
        icon: ImageIcon,
      }, // for homepage banners, titles, etc.
      { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
      // {
      //   label: "Who Are We?",
      //   href: "/admin/about-us",
      //   icon: Info,
      // },
      // {
      //   label: "Why Choose Us",
      //   href: "/admin/why-choose-us",
      //   icon: Star,
      // },
      {
        label: "Our Services",
        href: "/admin/our-services",
        icon: Briefcase,
      },
      {
        label: "Our Partners",
        href: "/admin/partners",
        icon: Users,
      },
      {
        label: "Social Links",
        href: "/admin/social-links",
        icon: Share2,
      },
    ],
  },
];

export function AdminNav({ collapsed = false }) {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<string[]>([]);
  const { data: bookingsData } = useGetBookings();

  const pendingBookingsCount =
    bookingsData?.bookings?.filter(
      (booking) => booking?.status.toLowerCase() === "pending"
    ).length || 0;

  const toggleSection = (label: string) => {
    setOpenSections((prev) =>
      prev?.includes(label)
        ? prev?.filter((item) => item !== label)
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
            const badge =
              route.label === "Bookings" && pendingBookingsCount > 0
                ? pendingBookingsCount.toString()
                : route.badge;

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

                    {!collapsed && badge && (
                      <Badge
                        variant="outline"
                        className={cn(
                          "bg-primary/5 text-primary",
                          route.label === "Bookings" &&
                            "bg-yellow-500/10 text-yellow-700 hover:bg-yellow-500/20"
                        )}
                      >
                        {badge}
                      </Badge>
                    )}
                  </Link>
                </TooltipTrigger>
                {collapsed && (
                  <TooltipContent side="right" className="text-xs font-medium">
                    <div className="flex items-center gap-2">
                      <p>{route.label}</p>
                      {badge && (
                        <Badge
                          variant="outline"
                          className={cn(
                            "h-5 bg-primary/5 text-primary",
                            route.label === "Bookings" &&
                              "bg-yellow-500/10 text-yellow-700"
                          )}
                        >
                          {badge}
                        </Badge>
                      )}
                    </div>
                  </TooltipContent>
                )}
              </Tooltip>
            );
          })}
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
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all",
                        isActive
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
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
