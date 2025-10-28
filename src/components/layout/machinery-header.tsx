"use client";
import React, { useState, useRef, useEffect } from "react";
import { Input } from "../ui/input";
import {
  Bell,
  Bookmark,
  ChevronDown,
  LogIn,
  LogOut,
  Search,
  ShoppingCart,
  User,
  User2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/authStore";
import Image from "next/image";

export default function MachineryHeader() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const handleLogout = useAuthStore((state) => state.logout);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = (event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node)
    ) {
      setDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const actionItems = [
    {
      icon: Bell,
      label: "Notifications",
      count: 2,
      color: "text-amber-600",
      href: "/profile",
    },
    {
      icon: Bookmark,
      label: "Bookmarks",
      count: 0,
      color: "text-blue-600",
      href: "/bookmarks",
    },
    {
      icon: ShoppingCart,
      label: "Cart",
      count: 3,
      color: "text-emerald-600",
      href: "/cart",
    },
  ];

  return (
    <header className="fixed h-20 top-0 left-0 right-0 z-80 bg-white border-b shadow-sm">
      <div className="mx-auto flex items-center justify-between px-6 py-4 gap-4">
        <div className="flex">
        {/* Logo */}
        <Link href="/property" className="hover:opacity-80 transition-opacity">
            <Image
              src="/images/trust-property-logo1.png"
              alt="Trust Business Group Logo"
              width={100}
              height={100}
              className="rounded-full bg-white p-0 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16"
            />
          </Link>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight w-64">
          <span className="text-primary">Trust</span> Machinery
        </h2>
        </div>

        {/* Search Bar */}
        {/*<div className="flex-1 max-w-xl relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search here for more..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-50 border-gray-200 focus-visible:ring-1 focus-visible:ring-primary transition"
          />
        </div>*/}

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2">
            {actionItems.map(({ icon: Icon, label, count, color, href }, i) => (
              <Link
                key={i}
                href={href}
                className="relative p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 group hover:scale-105"
                aria-label={label}
              >
                <Icon
                  className={`h-5 w-5 ${color} group-hover:scale-110 transition-transform duration-200`}
                />
                {/*count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {count}
                  </span>
                )*/}
              </Link>
            ))}

            {/* Profile Dropdown */}
            <div className="relative ml-2" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 p-3 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
              >
                <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <User2 className="h-4 w-4 text-white" />
                </div>
                <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-gray-700 transition-colors" />
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-md py-2 z-50">
                  {isAuthenticated ? (
                    <>
                      <Link
                        href="/profile"
                        onClick={() => {
                          setDropdownOpen(false);
                          router.push("/profile");
                        }}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <User size={18} />
                        Profile
                      </Link>
                      <button
                        onClick={() => {
                          setDropdownOpen(false);
                          handleLogout(() => router.replace("/login"));
                        }}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-100 w-full text-left"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      onClick={() => {
                        setDropdownOpen(false);
                        router.push("/login");
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-primary-yellow hover:bg-yellow-100"
                    >
                      <LogIn size={18} />
                      Login
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
