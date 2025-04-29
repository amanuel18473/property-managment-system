"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { PropertyItemss } from "@/type/property";
import ImageCarousel from "../ImageCarousel";

export default function RelatedList({ items }: { items: PropertyItemss[] }) {
  const router = useRouter();

  return (
    <div className="w-full px-20">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Related Items</h2>
      <div className="flex overflow-x-auto gap-8 pb-4 scrollbar-hide">
        {items.map((item) => (
          <Card
            key={item.id}
            className="flex-none w-[300px] rounded-xl shadow-md overflow-hidden bg-white transition-shadow hover:shadow-lg p-0 cursor-pointer"
            // onClick={() => router.push(`/detail/${item.id}`)}
          >
            <div className="relative h-[200px] overflow-hidden">
              <div className="absolute inset-0">
                <ImageCarousel images={item.images} />
              </div>
              <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-md text-white ${item.status === 'Sell' ? 'bg-blue-600' : 'bg-orange-500'}`}>
                {item.status}
              </span>
            </div>

            <CardContent className="px-5 pb-5 space-y-0">
              <div className="flex items-start justify-between">
                <h2 className="text-base font-semibold text-[#F59E0B] line-clamp-1">{item.title}</h2>
                <button
                  className="focus:outline-none"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering card navigation
                    localStorage.setItem('selectedColor', 'orange');
                  }}
                >
                  <svg
                    className="w-4 h-4 text-gray-400 fill-current hover:text-orange-500 transition-colors"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
                  </svg>
                </button>
              </div>

              <div className="text-sm font-bold text-blue-800 flex items-center gap-1">
                <svg className="w-3 h-3 text-blue-800" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18l-6-5V5a2 2 0 012-2h8a2 2 0 012 2v8l-6 5z" />
                </svg>
                {item.price}
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-600">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="line-clamp-1">{item.address}, {item.city}</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-700">
                <span className="flex items-center gap-1">📐 {item.area}</span>
                <span className="flex items-center gap-1">⭐ {item.rating}</span>
                <span className="flex items-center gap-1">👁️ {item.views}</span>
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  className="text-xs px-3 py-1 text-primary-yellow border border-primary-yellow rounded-full shadow hover:bg-primary-yellow hover:text-white transition-all"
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
    </div>
  );
}
