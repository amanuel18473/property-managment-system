"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import ImageCarousel from "./ImageCarousel";
import { PropertyItem } from "@/type/property";

export default function Grid({ items }: { items: PropertyItem[] }) {
  const router = useRouter();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 w-250 mx-auto">
      {items.map((item) => (
        <Card
          key={item.id}
          className="rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg p-0 cursor-pointer"
          onClick={() => router.push(`/detail/${item.id}`)}
        >
          <div className="relative">
            <ImageCarousel images={item.imageUrl} />

            <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${item.status === 'Sell' ? 'bg-blue-600' : 'bg-orange-500'}`}>
              {item.status}
            </span>
          </div>

          <CardContent className="px-4 py-0 space-y-0">
            <div className="flex items-start justify-between">
              <h2 className="text-lg font-semibold text-[#F59E0B]">{item.title}</h2>
              <button
                className="focus:outline-none"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering card navigation
                  localStorage.setItem('selectedColor', 'orange');
                }}
              >
                <svg
                  className="w-5 h-5 text-gray-400 fill-current hover:text-orange-500 transition-colors"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                </svg>
              </button>
            </div>

            <div className="text-base font-bold text-blue-800 flex items-center gap-1">
              <svg className="w-4 h-4 text-blue-800" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18l-6-5V5a2 2 0 012-2h8a2 2 0 012 2v8l-6 5z" />
              </svg>
              {item.price}
            </div>

            <p className="text-sm text-gray-600">{item.type}</p>
            <div className="text-sm text-gray-700">{item.category}</div>

            <div className="flex items-center gap-4 text-sm text-gray-700">
              <span className="flex items-center gap-1">🛏 {item.beds}</span>
              <span className="flex items-center gap-1">🛁 {item.showers}</span>
              <span className="flex items-center gap-1">📐 {item.area} sq. Area</span>
            </div>

            <div className="pt-2 pb-4 flex justify-end">
              <button
                className="text-sm px-4 py-1.5 text-primary-yellow border border-primary-yellow rounded-full shadow hover:bg-primary-yellow hover:text-white transition-all"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent card click
                  router.push(`/detail/${item.id}`);
                }}
              >
                View Details
              </button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
