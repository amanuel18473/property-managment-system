/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import { propertyItems } from "@/type/property";

export default function GridPage() {
  const [selectedAction, setSelectedAction] = useState<"buy" | "rent">("buy");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Trust Properties</h1>
      <div className="flex gap-8">
        <aside className="w-80 space-y-6">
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

        <div className="flex-1 space-y-8">
          <img
            src="/images/poop.png"
            alt="Header Banner"
            className="w-full h-64 object-cover rounded-xl shadow"
          />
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
