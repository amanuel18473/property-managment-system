/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import { propertyItems } from "@/type/property";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ChevronDown, Menu } from "lucide-react";
import Image from "next/image";

export default function PropertyPage() {
  const [selectedAction, setSelectedAction] = useState<"buy" | "rent">("buy");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  return (
    <main className="lg:pl-10 space-y-8 bg-gray-50 min-h-screen">
      <div className="sticky top-0 bg-white z-50">
        <div className="w-full flex items-center justify-between flex-wrap gap-4 py-4 px-6">
          {/* Logo and Title - Left */}
          <div className="flex items-center gap-2">
            <Image
              src="/images/trust-property-logo.png"
              alt="Trust Business Group Logo"
              width={40}
              height={40}
              className="rounded-full bg-white p-0.5"
            />
            <div>
              <h2 className="text-xl font-bold text-primary-yellow uppercase tracking-wider">
                Trust Business Group
              </h2>
              <a
                href="/property"
                className="text-sm text-blue-500 underline block pl-1"
              >
                <p className="text-sm text-gray-400 leading-relaxed">
                  Trust Properties
                </p>
              </a>
            </div>
          </div>

          {/* Search Field - Center */}
          <div className="flex-1 max-w-md w-full px-4">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
            />
          </div>

          {/* Profile and Language - Right */}

          <div className="flex items-center gap-4 pr-2">
            <div className="relative group cursor-pointer">
              <div className="flex items-center gap-1 text-black group-hover:text-primary-yellow transition-colors duration-200">
                <span className="text-base font-medium">EN</span>
                <ChevronDown size={18} />
              </div>
              <ul className="absolute top-full mt-2 right-0 bg-white text-black shadow-md rounded-md hidden group-hover:block">
                <li className="px-4 py-2 hover:bg-gray-100">EN</li>
                <li className="px-4 py-2 hover:bg-gray-100">አማ</li>
              </ul>
            </div>
            <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-white font-semibold">P</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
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

      <div className="flex gap-8">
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
          <Grid items={propertyItems} />
          <div className="flex justify-end items-center gap-2 mt-6">
            {[1, 2, 3, 4].map((num) => (
              <Button key={num} variant="outline" className="px-3 py-1 h-auto">
                {num}
              </Button>
            ))}
            <Button variant="outline" className="px-3 py-1 h-auto">
              Next
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
