"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { useShallow } from "zustand/react/shallow";
import { cn } from "@/lib/utils";
import { Menu, LogIn, LogOut, User, UserCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link as ScrollLink } from "react-scroll";

import { Sarabun } from "next/font/google";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { DialogHeader } from "@/components/ui/dialog";
import { DialogTitle } from "@radix-ui/react-dialog";

export const sarabun = Sarabun({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "about-us" },
  { name: "Services", href: "services" },
  { name: "Partners", href: "partners" },
  { name: "Agents", href: "agents" },
  { name: "FAQs", href: "faqs" },
  { name: "Contact", href: "contact" },
];

export default function HeroNavbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [currentHash, setCurrentHash] = useState("");

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isFetchingUserData = useAuthStore((state) => state.isFetchingUserData);
  const handleLogout = useAuthStore((state) => state.logout);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateHash = () => {
      setCurrentHash(window.location.hash);
    };

    updateHash(); // initial value
    window.addEventListener("hashchange", updateHash);

    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks
      .filter((link) => link.href.startsWith("#"))
      .map((link) => link.href.replace("#", ""));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCurrentHash(`#${entry.target.id}`);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -60% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  // Don't render anything until mounted to prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  const isActiveLink = (href: string) => {
    if (href.startsWith("#")) {
      return currentHash === href;
    }

    if (href === "/") {
      return pathname === "/" && currentHash === "";
    }

    return pathname.startsWith(href);
  };

  const handleMobileNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        sarabun.className,
        "w-full py-4 px-4 lg:py-5 md:px-6 lg:px-10 fixed top-0 z-50",
        // "w-full py-4 px-4 lg:pt-2 p md:px-6 lg:px-10 fixed top-0 z-50",
        scrolled ? "bg-black/60 backdrop-blur-md shadow-lg" : "bg-transparent"
      )}
    >
      <div className="w-full  mx-auto flex items-center justify-between">
        {/* Logo - Left Side */}
        <div className="flex-shrink-0">
          <Link
            href="/"
            className="text-primary-yellow text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight hover:text-yellow-300 transition-all duration-300 hover:scale-105"
          >
            <ImageWithFallback
              // src="/another/top-logo.svg"
              src="/trust-bussiness-group-logo.svg"
              alt="Logo"
              // width={200}
              // height={200}
              width={100}
              height={100}
              className="object-contain overflow-clip"
            />
          </Link>
        </div>

        {/* Desktop Navigation + Auth - Right Side */}
        <div className="hidden lg:flex items-center gap-2">
          {/* <div className="self-start py-6 hidden lg:flex items-center gap-2"> */}
          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              if (link.href === "/") {
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setCurrentHash("")}
                    className={cn(
                      "flex font-bold items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-all duration-300 hover:text-primary-yellow hover:scale-105",
                      isActiveLink(link.href)
                        ? "text-primary-yellow"
                        : "text-white hover:text-primary-yellow"
                    )}
                  >
                    <span className="whitespace-nowrap">
                      {link.name.toUpperCase()}
                    </span>
                  </Link>
                );
              }
              return (
                <ScrollLink
                  key={link.name}
                  to={link.href}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  onClick={() => setCurrentHash(`#${link.href}`)}
                  className={cn(
                    "flex font-bold items-center gap-1.5 px-3 py-2 rounded-lg text-xs cursor-pointer transition-all duration-300 hover:text-primary-yellow hover:scale-105",
                    isActiveLink(`#${link.href}`)
                      ? "text-primary-yellow"
                      : "text-white hover:text-primary-yellow"
                  )}
                >
                  <span className="whitespace-nowrap">
                    {link.name.toUpperCase()}
                  </span>
                </ScrollLink>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/20 mx-2"></div>

          {/* Auth Section */}
          <div className="flex items-center ">
            {isFetchingUserData ? (
              <Loader2 />
            ) : isAuthenticated ? (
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
                <DropdownMenuContent className="w-48  bg-white backdrop-blur-xl border-white/20 shadow-2xl">
                  <DropdownMenuItem
                    onClick={() => router.push("/profile")}
                    className="text-black hover:text-primary-yellow hover:bg-white/10 cursor-pointer text-sm"
                  >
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
            <SheetTrigger asChild className="mr-2">
              <Button
                variant="ghost"
                size="lg"
                className="border rounded-none border-white/70 text-white transition-all duration-300 p-4  backdrop-blur-md "
              >
                <Menu size={60} />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="top"
              className="w-10/12 max-w-sm mx-auto mt-24 bg-white backdrop-blur-xl text-black rounded-md shadow-2xl p-6 flex flex-col items-center"
            >
              <DialogHeader className="sr-only">
                <DialogTitle className="sr-only">
                  Trust Business Group
                </DialogTitle>
              </DialogHeader>
              <div className="flex flex-col items-center gap-2">
                {navLinks.map((link) => {
                  if (link.href === "/") {
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={handleMobileNavClick}
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:scale-105",
                          isActiveLink(link.href)
                            ? "text-primary-yellow"
                            : "text-black/90 hover:text-black"
                        )}
                      >
                        {link.name}
                      </Link>
                    );
                  }
                  return (
                    <ScrollLink
                      key={link.name}
                      to={link.href}
                      spy={true}
                      smooth={true}
                      offset={-80}
                      duration={500}
                      onClick={() => {
                        setCurrentHash(`#${link.href}`);
                        handleMobileNavClick();
                      }}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:scale-105 cursor-pointer",
                        isActiveLink(`#${link.href}`)
                          ? "text-primary-yellow"
                          : "text-black/90 hover:text-black"
                      )}
                    >
                      {link.name}
                    </ScrollLink>
                  );
                })}

                <div className="border-t border-white/30 space-y-2">
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/profile"
                        onClick={handleMobileNavClick}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-black/90 hover:text-black hover:bg-black/10 transition-all duration-300 border border-transparent hover:border-white/20"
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
