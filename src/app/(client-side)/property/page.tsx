/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import { propertyItems } from "@/types/property";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

import Navbar from "@/components/Navbar";
import NoResults from "@/components/NoResults";

export default function PropertyPage() {
  const [selectedAction, setSelectedAction] = useState<"buy" | "rent">("buy");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [bookmarkCount, setBookmarkCount] = useState(0);
  const [filteredItems, setFilteredItems] = useState(propertyItems);

  // Load bookmark count from localStorage on component mount
  useEffect(() => {
    const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
    setBookmarkCount(bookmarks.length);
  }, []);

  // Filter items based on selected category
  useEffect(() => {
    if (selectedCategory) {
      const filtered = propertyItems.filter(
        (item) => item.category === selectedCategory
      );
      setFilteredItems(filtered);
    } else {
      setFilteredItems(propertyItems);
    }
  }, [selectedCategory]);

  return (
    <main className=" space-y-8 bg-gray-50 min-h-screen">
      <Navbar />
      <div className="lg:pl-10">
        <div className="lg:pl-10 lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 space-y-6 p-4">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
              />
              {selectedCategory && (
                <Filters
                  selectedAction={selectedAction}
                  setSelectedAction={setSelectedAction}
                />
              )}
            </SheetContent>
          </Sheet>
        </div>
        <div className="flex items-center justify-between mb-0">
          {/* Mobile Search Field */}
        </div>

        <div className="flex gap-8 pb-10">
          {/* Desktop Sidebar */}
          <aside className="w-80 hidden lg:block sticky top-6 self-start h-[calc(100vh-3rem)] overflow-y-auto pr-2 space-y-6">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelect={setSelectedCategory}
            />
            {selectedCategory && (
              <Filters
                selectedAction={selectedAction}
                setSelectedAction={setSelectedAction}
              />
            )}
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Centered image */}
            {!selectedCategory && (
              <div className="flex justify-center">
                <img
                  src="/images/advertisement.jpg"
                  alt="Header Banner"
                  className="w-[1000px] h-64 object-cover rounded-xl shadow"
                />
              </div>
            )}

            {filteredItems.length > 0 ? (
              <>
                <Grid items={filteredItems} />
                <div className="flex justify-end items-center gap-2 mt-6">
                  {[1, 2, 3, 4].map((num) => (
                    <Button
                      key={num}
                      variant="outline"
                      className="px-3 py-1 h-auto"
                    >
                      {num}
                    </Button>
                  ))}
                  <Button variant="outline" className="px-3 py-1 h-auto">
                    Next
                  </Button>
                </div>
              </>
            ) : (
              <NoResults />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
