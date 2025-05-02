"use client";

import React, { useState } from "react";
import { Button } from "../ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SidebarContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <>
      {/* Mobile Floating Button */}
      <div className="fixed top-20 left-0 z-20 md:hidden">
        <Button
          onClick={() => setIsFilterOpen((prev) => !prev)}
          className="filter-toggle-btn rounded-none  w-14 shadow-xl bg-primary-yellow hover:bg-primary-yellow/90 text-black text-xl flex items-center justify-center"
          aria-label={isFilterOpen ? "Close filters" : "Open filters"}
        >
          {isFilterOpen ? (
            <X className="h-6 w-fit" />
          ) : (
            <Menu className="h-6 w-fit" />
          )}
        </Button>
      </div>

      {/* Mobile Overlay */}
      <div
        className={cn(
          "md:hidden",
          isFilterOpen
            ? "fixed inset-0 z-40 backdrop-blur-sm bg-black/30 transition-opacity duration-300"
            : "",
          isFilterOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsFilterOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={cn(
          "pb-20 fixed top-0 left-0 md:sticky md:top-20 md:flex md:flex-col w-80 bg-white max-sm:z-50 transition-transform duration-300 ease-in-out h-full md:h-screen md:w-80 md:mx-0 md:translate-x-0 md:pointer-events-auto md:opacity-100 border md:border-0 rounded-lg md:rounded-none shadow-md md:shadow-none",
          isFilterOpen ? "max-sm:translate-x-0" : "max-sm:-translate-x-full"
        )}
      >
        {/* Sidebar header for mobile */}

        <div className="md:hidden sticky top-0 z-10 px-4 py-3 border-b bg-white flex items-center justify-between">
          <h2 className="text-lg font-medium">Filters</h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFilterOpen(false)}
            className="rounded-full h-8 w-8"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        {children}
      </aside>
    </>
  );
}
