"use client";

import { useAuthStore } from "@/stores/authStore";
import { LogIn, LogOut, User, ChevronDown, User2, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const handleLogout = useAuthStore((state) => state.logout);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get("search") || "");
  const debouncedSearch = useDebounce(searchInput, 500);

  // Update search input when URL search param changes
  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchInput(searchParam);
    }
  }, [searchParams]);

  // Handle search and navigation
  const handleSearch = () => {
    if (debouncedSearch.trim().length >= 3) {
      const searchQuery = encodeURIComponent(debouncedSearch.trim());
      if (pathname === "/property") {
        // If we're on the property page, just update the URL
        router.push(`/property?search=${searchQuery}`);
      } else {
        // If we're not on the property page, navigate there with search
        router.push(`/property?search=${searchQuery}`);
      }
    }
  };

  // Handle search on Enter key
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Handle search input change
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
    if (e.target.value.trim().length >= 3) {
      handleSearch();
    }
  };

  return (
    <div className="sticky top-0 bg-white z-20 pr-5 shadow-sm">
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-1 px-3 py-1">
        {/* Logo and Title - Left */}
        <div className="flex items-center gap-1 w-full md:w-auto justify-between md:justify-start">
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <Image
              src="/images/trust-property-logo1.png"
              alt="Trust Business Group Logo"
              width={100}
              height={100}
              className="rounded-full bg-white p-0 w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16"
            />
          </Link>
          <div className="hidden md:block">
            {/* <Link
              href="/property"
              className="text-sm text-blue-500 underline block pl-1"
            >
              <p className="text-xs text-gray-400 leading-relaxed">
                Trust Properties
              </p>
            </Link> */}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/bookmarks"
              className="relative cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="View bookmarked properties"
            >
              <div className="relative">
                <div className="w-7 h-7 rounded-full bg-primary-yellow flex items-center justify-center hover:bg-primary-yellow/80 transition-colors">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                    />
                  </svg>
                </div>
              </div>
            </Link>
            <Link
              href="/profile"
              className="cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="View profile"
            >
              <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center">
                <span className="text-white font-semibold text-xs">P</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Search Field - Center */}
        {/* <div className="w-full md:flex-1 md:max-w-md px-2 md:px-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              value={searchInput}
              onChange={handleSearchChange}
              onKeyPress={handleKeyPress}
              className="w-full pl-10 pr-4 py-1.5 md:py-1.5 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm"
            />
          </div>
        </div> */}

        <div className="hidden md:flex items-center gap-2 md:gap-4 pr-2">
          <Link
            href="/bookmarks"
            className="relative cursor-pointer hover:opacity-80 transition-opacity"
            aria-label="View bookmarked properties"
          >
            <div className="relative">
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary-yellow flex items-center justify-center hover:bg-primary-yellow/80 transition-colors">
                <svg
                  className="w-4 h-4 md:w-5 md:h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </div>
            </div>
          </Link>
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
  );
}
