"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import {
  Menu,
  Home,
  Phone,
  LogIn,
  LogOut,
  User,
  UserCircle2,
  Building2,
  HelpCircle,
  Users2,
  Handshake,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function HeroNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { isAuthenticated, logout: handleLogout } = useAuthStore(
    useShallow((state) => ({
      isAuthenticated: state.isAuthenticated,
      logout: state.logout,
    }))
  );

  const router = useRouter();
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "Services", href: "#services", icon: Building2 },
    { name: "About", href: "#about-us", icon: User },
    { name: "Partners", href: "#partners", icon: Handshake },
    { name: "FAQs", href: "#faqs", icon: HelpCircle },
    { name: "Agents", href: "#agents", icon: Users2 },
    { name: "Contact", href: "#contact", icon: Phone },
  ];

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="w-full bg-black/25 backdrop-blur-lg border-b border-white/10 py-3 px-4 lg:px-6 sticky top-0 z-50 shadow-xl shadow-black/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo - Left Side */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            className="text-primary-yellow text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight hover:text-yellow-300 transition-all duration-300 hover:scale-105"
          >
            Trust Properties
          </Link>
        </div>

        {/* Desktop Navigation + Auth - Right Side */}
        <div className="hidden lg:flex items-center gap-2">
          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-300 hover:bg-white/10 hover:backdrop-blur-sm hover:scale-105",
                    isActiveLink(link.href)
                      ? "text-primary-yellow bg-primary-yellow/15 shadow-md shadow-primary-yellow/20 border border-primary-yellow/30"
                      : "text-white/90 hover:text-white border border-transparent hover:border-white/20"
                  )}
                >
                  <Icon size={14} />
                  <span className="whitespace-nowrap">{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/20 mx-2"></div>

          {/* Auth Section */}
          <div className="flex items-center">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white hover:text-primary-yellow hover:bg-white/10 transition-all duration-300 px-3 py-2 rounded-lg border border-transparent hover:border-white/20 hover:scale-105"
                  >
                    <UserCircle2 size={16} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-black/90 backdrop-blur-md border-white/20 shadow-2xl">
                  <DropdownMenuItem className="text-white hover:text-primary-yellow hover:bg-white/10 cursor-pointer text-sm">
                    <User size={14} className="mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/20" />
                  <DropdownMenuItem
                    onClick={() => handleLogout(() => router.replace("/login"))}
                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10 cursor-pointer text-sm"
                  >
                    <LogOut size={14} className="mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="text-white hover:text-primary-yellow hover:bg-primary-yellow/10 transition-all duration-300 border border-white/20 hover:border-primary-yellow/50 px-4 py-2 rounded-lg font-medium hover:scale-105 text-xs"
              >
                <Link href="/login" className="flex items-center gap-1.5">
                  <LogIn size={14} />
                  Login
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Menu Button - Right Side */}
        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:text-primary-yellow hover:bg-white/10 transition-all duration-300 p-2.5 rounded-lg border border-transparent hover:border-white/20"
              >
                <Menu size={20} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] bg-black/95 backdrop-blur-xl border-white/20 text-white"
            >
              <SheetHeader className="text-left mb-6">
                <SheetTitle className="text-primary-yellow text-xl font-bold">
                  Trust Properties
                </SheetTitle>
                <SheetDescription className="text-white/70 text-sm">
                  Navigate through our services
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={handleMobileNavClick}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:scale-105",
                        isActiveLink(link.href)
                          ? "text-primary-yellow bg-primary-yellow/15 shadow-md shadow-primary-yellow/20 border border-primary-yellow/30"
                          : "text-white/90 hover:text-white border border-transparent hover:border-white/20"
                      )}
                    >
                      <Icon size={18} />
                      {link.name}
                    </Link>
                  );
                })}

                <div className="border-t border-white/30 mt-4 pt-4 space-y-2">
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/profile"
                        onClick={handleMobileNavClick}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300 border border-transparent hover:border-white/20"
                      >
                        <User size={18} />
                        Profile
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout(() => router.replace("/login"));
                          handleMobileNavClick();
                        }}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300 w-full text-left border border-transparent hover:border-red-500/20"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={handleMobileNavClick}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-yellow hover:text-yellow-300 hover:bg-primary-yellow/10 transition-all duration-300 border border-primary-yellow/30 hover:border-primary-yellow/50 hover:scale-105"
                    >
                      <LogIn size={18} />
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

// "use client";

// import Link from "next/link";

// import { useRouter, usePathname } from "next/navigation";
// import { useAuthStore } from "@/stores/authStore";
// import { useShallow } from "zustand/react/shallow";
// import { cn } from "@/lib/utils";

// export default function HeroNavbar() {
//   const { isAuthenticated, logout: handleLogout } = useAuthStore(
//     useShallow((state) => ({
//       isAuthenticated: state.isAuthenticated,
//       logout: state.logout,
//     }))
//   );

//   const router = useRouter();
//   const pathname = usePathname();
//   const navLinks = [
//     { name: "Home", href: "/" },
//     { name: "Properties", href: "/properties" },
//     { name: "Machinery", href: "/machinery" },
//     { name: "About Us", href: "/about-us" },
//     { name: "Contact Us", href: "/contact-us" },
//   ];
//   return (
//     <nav className="w-full bg-transparent py-4 px-6">
//       <div className="max-w-7xl mx-auto flex items-center justify-between">
//         <Link
//           href="/"
//           className="text-primary-yellow text-3xl font-extrabold tracking-wide"
//         >
//           Trust Properties
//         </Link>

//         <div className="flex items-center gap-6">
//           {navLinks.map((link) => (
//             <Link
//               key={link.name}
//               href={link.href}
//               className={cn(
//                 "text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium",
//                 pathname.startsWith(link.href)
//                   ? "text-primary-yellow"
//                   : "text-white"
//               )}
//             >
//               {link.name}
//             </Link>
//           ))}

//           {/* <LanguageChoice /> */}

//           {isAuthenticated ? (
//             <button
//               onClick={() => handleLogout(() => router.replace("/login"))}
//               className="text-white hover:text-red-400 transition-colors duration-200 text-base font-medium"
//             >
//               Logout
//             </button>
//           ) : (
//             <Link
//               href="/login"
//               className="text-white hover:text-primary-yellow transition-colors duration-200 text-base font-medium"
//             >
//               Login
//             </Link>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
