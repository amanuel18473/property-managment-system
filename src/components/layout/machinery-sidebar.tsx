"use client";

import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import SubCategoriesFilterCard from "../shared/sidebar/sub-category-filter-card";
import CategoriesFilterCard from "../shared/sidebar/categories-filter-card";
import LocationsFilterCard from "../shared/sidebar/location-filter-card";
import ActiveFitersCard from "../shared/sidebar/activer-filters-card";
import BuyRentToggle from "../shared/sidebar/buy-rent-toggle";

import { useUpdateSearchParams } from "@/hooks/use-params";

export default function MachinerySidebar() {
  const { allSelectedParams } = useUpdateSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const activeCategoryCount = Object.values(allSelectedParams).filter(
    (v) => v !== "all"
  ).length;

  return (
    <>
      {/* Mobile Floating Button */}
      <div className="fixed bottom-4 right-4 z-50 md:hidden">
        <Button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="rounded-full w-14 h-14 shadow-lg bg-primary-yellow hover:bg-primary-yellow/90 text-black"
        >
          <span className="text-2xl">
            {isFilterOpen
              ? "✕"
              : `🔍${activeCategoryCount > 0 ? ` ${activeCategoryCount}` : ""}`}
          </span>
        </Button>
      </div>

      {/* Sidebar */}
      <motion.aside
        className={cn(
          "fixed inset-0 md:sticky md:top-20 py-5 md:h-[calc(100vh-6rem)] md:w-80 md:mx-0 flex flex-col bg-white z-20 border md:border-0 rounded-lg md:rounded-none shadow-md md:shadow-none",
          isFilterOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
          "md:pointer-events-auto md:opacity-100"
        )}
        animate={{
          opacity: isMobile ? (isFilterOpen ? 1 : 0) : 1,
          y: isMobile ? (isFilterOpen ? 0 : 30) : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Mobile Overlay */}
        {isMobile && isFilterOpen && (
          <div
            className="fixed inset-0 bg-black/30"
            onClick={() => setIsFilterOpen(false)}
          />
        )}

        {/* Sidebar content */}
        <div className="relative flex flex-col p-4 overflow-y-auto h-full gap-6">
          {/* Categories */}
          <CategoriesFilterCard />

          {/* Type Toggle (Buy/Rent) */}
          <BuyRentToggle />

          {/* Subcategories */}
          <SubCategoriesFilterCard />

          {/* Locations */}
          <LocationsFilterCard />

          {/* Active Filters */}
          {activeCategoryCount > 0 && <ActiveFitersCard />}
        </div>
      </motion.aside>
    </>
  );
}
