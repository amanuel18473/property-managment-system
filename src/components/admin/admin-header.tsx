"use client";

import {
  Moon,
  Sun,
  User,
  Settings,
  LogOut,
  ChevronRight,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { useAuthStore } from "@/stores/authStore";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { NotificationsDropdown } from "./notifications-dropdown";

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
}

export function Header({ theme, toggleTheme }: HeaderProps) {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);

  const crumbs = segments.map((segment, idx) => {
    const href = "/" + segments.slice(0, idx + 1).join("/");
    const name = segment
      .replace(/-/g, " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());

    return { href, name };
  });

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6 w-full">
      {/* Breadcrumbs */}
      <nav className="text-sm text-muted-foreground flex items-center gap-1 truncate max-w-[70%]">
        <Link href="/" className="text-muted-foreground hover:text-primary">
          <Home className="w-4 h-4" />
        </Link>

        {crumbs.map((crumb, index) => (
          <div key={index} className="flex items-center gap-1 truncate">
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <Link
              href={crumb.href}
              className="hover:text-primary capitalize truncate"
            >
              {crumb.name}
            </Link>
          </div>
        ))}
      </nav>

      {/* Right-side controls */}
      <div className="flex items-center gap-3 min-w-0">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="shrink-0 justify-start gap-2 rounded-xl"
                aria-label={`Switch to ${
                  theme === "dark" ? "light" : "dark"
                } mode`}
              >
                {theme === "dark" ? (
                  <Sun className="size-5 font-bold" />
                ) : (
                  <Moon className="size-5 font-bold" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent className="text-xs bg-white dark:bg-gray-900 rounded-xl p-2 shadow-lg">
              Switch to {theme === "dark" ? "light" : "dark"} mode
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <NotificationsDropdown />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="shrink-0 rounded-full p-0">
              <Avatar className="h-9 w-9 border-2 border-primary/10">
                <AvatarImage src="/images/agent-man.png" alt="User" />
                <AvatarFallback>
                  {user?.fullName
                    ?.split(" ")
                    .map((name) => name[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => router.push("/profile")}
              className="cursor-pointer"
            >
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => logout()}
              className="cursor-pointer text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
