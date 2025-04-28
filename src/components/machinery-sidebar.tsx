"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const categories = [
  { id: "all", label: "All Categories" },
  { id: "agriculture", label: "Agriculture Machines" },
  { id: "construction", label: "Construction Machinery" },
  { id: "industrial", label: "Industrial Machinery" },
];

const subCategories = [
  { id: "all", label: "All" },
  { id: "tractor", label: "Tractor" },
  { id: "excavator", label: "Excavator" },
  { id: "loader", label: "Loader" },
  { id: "drill", label: "Drill" },
  { id: "baler", label: "Baler" },
];

const locations = [
  { id: "all", label: "All Locations" },
  { id: "Adama", label: "Adama" },
  { id: "Addis Ababa", label: "Addis Ababa" },
  { id: "Hawassa", label: "Hawassa" },
  { id: "Mekelle", label: "Mekelle" },
];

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

function CategoriesFilterCard({
  updateParam,
  selected,
}: {
  updateParam: (key: string, value: string) => void;
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  };
}) {
  return (
    <Card>
      <CardContent className="space-y-4">
        <h3 className="text-lg text-center font-semibold text-gray-800">
          Categories
        </h3>
        <ul className="space-y-2">
          {categories.map(({ id, label }) => (
            <div key={id}>
              <Button
                variant="outline"
                onClick={() => updateParam("category", id)}
                className={cn(
                  "w-full text-left py-3 transition-all duration-200",
                  selected.category === id
                    ? "bg-primary-yellow hover:bg-primary-yellow/70 text-black shadow transform scale-105"
                    : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                )}
              >
                {label}
              </Button>
            </div>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

function SubCategoriesFilterCard({
  selected,
  updateSubCategoryParam,
}: {
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  };
  updateSubCategoryParam: (key: string, value: string) => void;
}) {
  return (
    <Card>
      <CardContent>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">
          Sub Categories
        </h3>
        <div className="flex flex-wrap gap-3">
          {subCategories.map(({ id, label }) => (
            <Button
              key={id}
              variant={
                selected.subcategory.includes(id) ? "default" : "outline"
              }
              onClick={() => updateSubCategoryParam("subcategory", id)}
              className={cn(
                "px-4 py-2 rounded-full font-medium transition-all duration-200",
                selected.subcategory.includes(id)
                  ? "bg-primary-yellow hover:bg-primary-yellow/90 text-black border-2 border-yellow-500"
                  : "border-gray-200 hover:border-gray-300"
              )}
            >
              {label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function LocationsFilterCard({
  selected,
  updateParam,
}: {
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  };
  updateParam: (key: string, value: string) => void;
}) {
  return (
    <Card>
      <CardContent>
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Location</h3>
        <div className="relative">
          <select
            value={selected.location}
            onChange={(e) => updateParam("location", e.target.value)}
            className="appearance-none w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm bg-white font-medium text-gray-700 focus:border-primary-yellow focus:ring focus:ring-yellow-200"
          >
            {locations.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400">
            ▼
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ActiveFitersCard(
  selected: {
    category: string;
    subcategory: string[];
    type: string;
    location: string;
  },
  updateParam: (key: string, value: string) => void,
  updateSubCategoryParam: (key: string, value: string) => void,
  handleClearFilters: () => void
) {
  return (
    <Card>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="text-sm font-medium text-gray-500">
            Active Filters:
          </div>
          <div className="flex flex-wrap gap-2">
            {selected.category !== "all" && (
              <FilterBadge
                label={
                  categories.find((c) => c.id === selected.category)?.label
                }
                onRemove={() => updateParam("category", "all")}
              />
            )}
            {selected.subcategory.length != 0 &&
              subCategories.map(
                ({ id, label }) =>
                  selected.subcategory.includes(id) && (
                    <FilterBadge
                      key={id}
                      label={label}
                      onRemove={() => updateSubCategoryParam("subcategory", id)}
                    />
                  )
              )}
            {selected.type !== "buy" && (
              <FilterBadge
                label={
                  selected.type.charAt(0).toUpperCase() + selected.type.slice(1)
                }
                onRemove={() => updateParam("type", "buy")}
              />
            )}
            {selected.location !== "all" && (
              <FilterBadge
                label={selected.location}
                onRemove={() => updateParam("location", "all")}
              />
            )}
          </div>
          <Button
            variant="outline"
            onClick={handleClearFilters}
            className="text-sm text-red-500 border-red-300 hover:bg-red-50"
          >
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// Separate mini component for Filter Badges
function FilterBadge({
  label,
  onRemove,
}: {
  label: string | undefined;
  onRemove: () => void;
}) {
  return (
    <div className="bg-primary-yellow/20 px-3 py-1 rounded-full text-sm flex items-center">
      {label}
      <button
        onClick={onRemove}
        className="ml-2 text-gray-500 hover:text-black"
      >
        ✕
      </button>
    </div>
  );
}
