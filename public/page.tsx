"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import { cn } from "@/lib/utils";
import { LogIn, LogOut, UserCircle2, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ImageWithFallback from "@/components/shared/image-with-fallback";

// 🔸 NAVIGATION DATA (with subtext + image for all dropdowns)
const navLinks = [
  { name: "About", href: "about-us" },
  {
    name: "Properties",
    href: "property",
    dropdown: [
      {
        title: "All Properties",
        subtext: "Explore all listings across Ethiopia.",
        image: "/images/property/img1.png",
        href: "/property",
      },
      {
        title: "Residential",
        subtext: "Apartments, villas & modern homes.",
        image: "/images/property/img2.png",
        href: "/property/residential",
      },
      {
        title: "Commercial",
        subtext: "Office spaces & retail shops.",
        image: "/images/property/img3.png",
        href: "/property/commercial",
      },
      {
        title: "Leasing",
        subtext: "Flexible leasing options available.",
        image: "/images/property/img4.png",
        href: "/property/leasing",
      },
    ],
  },
  {
    name: "Machineries",
    href: "machinery",
    dropdown: [
      {
        title: "All Machineries",
        subtext: "Heavy and light-duty machines.",
        image: "/images/machinery/machinery-1.png",
        href: "/machinery",
      },
      {
        title: "Industrial",
        subtext: "Powerful tools for large operations.",
        image: "/images/machinery/machinery-2.png",
        href: "/machinery/industrial",
      },
      {
        title: "Construction",
        subtext: "Reliable equipment for every project.",
        image: "/images/machinery/machinery-3.png",
        href: "/machinery/construction",
      },
    ],
  },
  { name: "Services", href: "services" },
  { name: "Contact Us", href: "contact" },
];

export default function HeroNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isFetchingUserData = useAuthStore((s) => s.isFetchingUserData);
  const handleLogout = useAuthStore((s) => s.logout);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);

    if (typeof window !== "undefined" && "ontouchstart" in window) {
      setIsTouchDevice(true);
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search + dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isSearchOpen && searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (openDropdown) {
        const nav = document.querySelector("nav");
        if (nav && !nav.contains(e.target as Node)) {
          setOpenDropdown(null);
        }
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown, isSearchOpen]);

  if (!mounted) return null;

  const isActiveLink = (href: string) => pathname.startsWith(href);

  return (
    <nav
      className={cn(
        "font-sarabun w-full fixed top-0 z-50 h-16 transition-all duration-500",
        scrolled
          ? "bg-gradient-to-r from-[#2c2c2c] to-[#1a1a1a] backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="w-full max-w-7xl mx-auto h-full flex items-center justify-between px-6">
        {/* LEFT NAV LINKS */}
        <div className="hidden lg:flex items-center gap-8 h-full">
          {navLinks.slice(0, 3).map((link) =>
            link.dropdown ? (
              <div key={link.name} className="relative h-full flex items-center">
                {/* Main link */}
                <button
                  onMouseEnter={() => {
                    if (!isTouchDevice) {
                      setOpenDropdown(link.name);
                      setHoveredIndex(0);
                    }
                  }}
                  onMouseLeave={() => !isTouchDevice && setOpenDropdown(null)}
                  onClick={() => {
                    if (isTouchDevice) {
                      setOpenDropdown(openDropdown === link.name ? null : link.name);
                      setHoveredIndex(0);
                    }
                  }}
                  className={cn(
                    "relative text-sm font-semibold uppercase flex items-center h-full after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#d5a353] after:transition-all hover:after:w-full",
                    "text-white hover:text-white",
                    isActiveLink(link.href) && "text-[#d5a353]"
                  )}
                >
                  {link.name}
                </button>

                {/* DROPDOWN */}
                <div
                  className={cn(
                    "absolute top-full left-0 w-[75vw] bg-white shadow-xl z-50 transition-all duration-500 ease-out rounded-lg overflow-hidden",
                    openDropdown === link.name
                      ? "opacity-100 translate-y-0 visible"
                      : "opacity-0 -translate-y-5 invisible"
                  )}
                  onMouseEnter={() => !isTouchDevice && setOpenDropdown(link.name)}
                  onMouseLeave={() => !isTouchDevice && setOpenDropdown(null)}
                >
                  {/* 🟡 UNIFIED LAYOUT: text + subtext + image side-by-side */}
                  <div className="grid grid-cols-2 divide-x divide-gray-200">
                    {/* LEFT COLUMN — LINKS */}
                    <div className="flex flex-col p-8 space-y-5">
                      {link.dropdown.map((item, idx) => (
                        <div
                          key={idx}
                          onMouseEnter={() => setHoveredIndex(idx)}
                          onClick={() => {
                            router.push(item.href);
                            setOpenDropdown(null);
                          }}
                          className="group flex items-center justify-between gap-6 p-3 rounded-md hover:bg-gray-100 transition-all duration-300 cursor-pointer"
                        >
                          <div className="flex flex-col">
                            <span className="text-base font-semibold text-gray-800 group-hover:text-[#d5a353]">
                              {item.title}
                            </span>
                            {item.subtext && (
                              <span className="text-sm text-gray-500">
                                {item.subtext}
                              </span>
                            )}
                          </div>
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-24 h-16 object-cover rounded-md shadow-sm group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>

                    {/* RIGHT COLUMN — PREVIEW IMAGE */}
                    <div className="relative bg-gray-100 flex items-center justify-center">
                      <img
                        src={link.dropdown[hoveredIndex]?.image}
                        alt={link.dropdown[hoveredIndex]?.title}
                        className="w-full h-[500px] object-cover transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-black/25" />
                      <span className="absolute bottom-6 left-6 text-white text-lg font-semibold">
                        {link.dropdown[hoveredIndex]?.title}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                href={`/${link.href}`}
                className={cn(
                  "relative text-sm font-semibold uppercase flex items-center h-full after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#d5a353] after:transition-all hover:after:w-full",
                  "text-white hover:text-white",
                  isActiveLink(link.href) && "text-[#d5a353]"
                )}
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* LOGO */}
        <div className="flex-shrink-0 h-full flex items-center justify-center">
          <Link href="/">
            <ImageWithFallback
              src="/trust-bussiness-group-logo.svg"
              alt="Trust Business Group"
              width={150}
              height={150}
              className="object-contain mx-auto max-h-16 transition-all duration-500"
            />
          </Link>
        </div>

        {/* RIGHT NAV (Search + Auth) */}
        <div className="hidden lg:flex items-center gap-6 h-full relative">
          {navLinks.slice(3).map((link) => (
            <Link
              key={link.name}
              href={`/${link.href}`}
              className={cn(
                "relative text-sm font-semibold uppercase flex items-center h-full after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#d5a353] after:transition-all hover:after:w-full",
                "text-white hover:text-white",
                isActiveLink(link.href) && "text-[#d5a353]"
              )}
            >
              {link.name}
            </Link>
          ))}

          {/* Search */}
          <div className="relative" ref={searchRef}>
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white hover:text-[#d5a353] transition-colors flex items-center h-full"
            >
              <Search size={18} />
            </button>
            {isSearchOpen && (
              <div className="absolute top-full right-0 mt-2 bg-white shadow-xl rounded-lg p-3 min-w-[300px] z-50">
                <input
                  type="text"
                  placeholder="Type to search..."
                  autoFocus
                  className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#d5a353]"
                />
              </div>
            )}
          </div>

          {/* Auth */}
          <div className="flex items-center">
            {isFetchingUserData ? (
              <Loader2 className="text-white animate-spin" />
            ) : isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-white">
                    <UserCircle2 size={18} />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-white shadow-xl">
                  <DropdownMenuItem
                    onClick={() => router.push("/profile")}
                    className="text-sm cursor-pointer"
                  >
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleLogout(() => router.replace("/login"))}
                    className="text-sm text-red-500 cursor-pointer"
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button asChild variant="ghost" size="sm" className="text-white">
                <Link href="/login" className="flex items-center gap-1.5">
                  <LogIn size={14} /> Login
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
