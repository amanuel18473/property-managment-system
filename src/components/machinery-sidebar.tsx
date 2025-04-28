"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SubCategoriesFilterCard from "./shared/sub-category-filter-card";
import CategoriesFilterCard from "./shared/categories-filter-card";
import LocationsFilterCard from "./shared/location-filter-card";
import ActiveFitersCard from "./shared/activer-filters-card";

export default function MachinerySidebar() {
  const searchParams = useSearchParams();
  const router = useRouter();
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

  const selected = {
    category: searchParams.get("category") || "all",
    subcategory: searchParams.getAll("subcategory") || "all",
    type: searchParams.get("type") || "buy",
    location: searchParams.get("location") || "all",
  };

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/machinery?${params.toString()}`);
    if (isMobile) {
      setIsFilterOpen(false);
    }
  };

  const updateSubCategoryParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    // Get all current values for the key
    const currentValues = params.getAll(key);
    console.log(currentValues);

    if (value === "all") {
      params.delete(key);
    } else {
      if (currentValues.includes(value)) {
        // If value already selected, remove it (toggle behavior)
        const updatedValues = currentValues.filter((v) => v !== value);
        params.delete(key);
        updatedValues.forEach((v) => params.append(key, v));
      } else {
        // Otherwise, add the new value
        params.append(key, value);
      }
    }

    router.push(`/machinery?${params.toString()}`);

    if (isMobile) {
      setIsFilterOpen(false);
    }
  };

  const handleClearFilters = () => {
    router.push("/machinery");
    if (isMobile) {
      setIsFilterOpen(false);
    }
  };

  const activeCategoryCount = Object.values(selected).filter(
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
          "fixed inset-0 md:sticky md:top-24 md:h-[calc(100vh-6rem)] md:w-80 md:mx-0 flex flex-col bg-white z-40 border md:border-0 rounded-lg md:rounded-none shadow-md md:shadow-none",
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
          <CategoriesFilterCard updateParam={updateParam} selected={selected} />

          {/* Type Toggle (Buy/Rent) */}
          <Card>
            <CardContent className="flex gap-4 p-4">
              {["buy", "rent"].map((type) => (
                <Button
                  key={type}
                  onClick={() => updateParam("type", type)}
                  className={cn(
                    "flex-1 py-3 text-center",
                    selected.type === type
                      ? "bg-primary-yellow hover:bg-primary-yellow/80 text-black"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                  )}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Subcategories */}
          <SubCategoriesFilterCard
            selected={selected}
            updateSubCategoryParam={updateSubCategoryParam}
          />

          {/* Locations */}
          <LocationsFilterCard selected={selected} updateParam={updateParam} />

          {/* Active Filters */}
          {activeCategoryCount > 0 &&
            ActiveFitersCard(
              selected,
              updateParam,
              updateSubCategoryParam,
              handleClearFilters
            )}
        </div>
      </motion.aside>
    </>
  );
}
