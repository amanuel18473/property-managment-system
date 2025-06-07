"use client";

import React, { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SidebarContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isFilterOpen]);

  return (
    <>
      {/* Mobile Floating Button */}
      <div className="fixed top-16 sm:top-20 left-2 z-30 lg:hidden">
        <Button
          onClick={() => setIsFilterOpen((prev) => !prev)}
          className="filter-toggle-btn rounded-lg w-12 h-12 sm:w-14 sm:h-14 shadow-xl bg-primary-yellow hover:bg-primary-yellow/90 text-black flex items-center justify-center transition-all duration-200"
          aria-label={isFilterOpen ? "Close filters" : "Open filters"}
        >
          {isFilterOpen ? (
            <X className="h-5 w-5 sm:h-6 sm:w-6" />
          ) : (
            <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
          )}
        </Button>
      </div>

      {/* Mobile Overlay */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-40 transition-all duration-300",
          isFilterOpen
            ? "backdrop-blur-sm bg-black/50 opacity-100"
            : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsFilterOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        className={cn(
          // Base styles
          "bg-white transition-all duration-300 ease-in-out border-r",
          // Mobile styles (< lg)
          "lg:hidden fixed top-0 left-0 z-50 w-full max-w-sm h-full overflow-hidden",
          "transform shadow-xl rounded-r-lg",
          isFilterOpen ? "translate-x-0" : "-translate-x-full",
          // Tablet and Desktop styles (>= lg)
          "lg:block lg:static lg:translate-x-0 lg:w-72 xl:w-80",
          "lg:sticky lg:top-16 sm:lg:top-20 lg:h-[calc(100vh-4rem)] sm:lg:h-[calc(100vh-5rem)]",
          "lg:shadow-none lg:rounded-none lg:max-w-none"
        )}
      >
        {/* Mobile Header */}
        <div className="lg:hidden sticky top-0 z-10 px-4 py-3 sm:px-6 sm:py-4 border-b bg-white flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Filters
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFilterOpen(false)}
            className="rounded-full h-8 w-8 sm:h-10 sm:w-10 hover:bg-gray-100"
            aria-label="Close filters"
          >
            <X className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>

        {/* Scrollable Content */}
        <div className="h-full overflow-y-auto lg:h-[calc(100vh-4rem)] sm:lg:h-[calc(100vh-5rem)]">
          {children}
        </div>
      </aside>
    </>
  );
}
