"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const categories = [
  { id: "all", label: "All Categories" },
  {
    id: "agriculture",
    label: "Agriculture Machines",
  },
  {
    id: "construction",
    label: "Construction Machinery",
  },
  { id: "industrial", label: "Industrial Machinery" },
];

export default function MachinerySidebar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedCategory = searchParams.get("category") || "all";

  const handleSelect = (categoryId: string) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }
    router.push(`/machinery?${params.toString()}`);
  };

  return (
    <aside className="flex flex-col w-64 h-screen fixed top-20 left-0 z-40 bg-white border-r border-gray-200 shadow-lg">
      <div className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
        {categories.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => handleSelect(id)}
            className={cn(
              "cursor-pointer px-3 py-2 border-b ",
              "transition-colors rounded-md",
              selectedCategory === id
                ? "bg-primary-yellow text-white font-medium"
                : "text-gray-700 hover:text-black hover:bg-gray-100"
            )}
          >
            <div className="flex items-center gap-3">
              <span className="truncate">{label}</span>
            </div>
          </button>
        ))}
      </div>
    </aside>
  );
}
