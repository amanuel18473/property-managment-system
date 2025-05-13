"use client";
import { useState, useEffect } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Navbar from "@/components/Navbar";
import NoResults from "@/components/NoResults";
import Image from "next/image";

// import { getAllProperties } from "@/services/propertyService";
import { Property } from "@/types/property.type";
import { getAllProperties, getPropertiesByCategoryId } from "@/services/property-service";

export default function PropertyPage() {
  const [selectedAction, setSelectedAction] = useState<"buy" | "rent">("buy");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredItems, setFilteredItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect(() => {
  //   const bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");
  //   setBookmarkCount(bookmarks.length);
  // }, []);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        let data: Property[] = [];
        if (selectedCategory) {
          data = await getPropertiesByCategoryId(selectedCategory);
        } else {
          data = await getAllProperties();
        }
  
        setProperties(data);
        const filtered = data.filter(
          (item) => item.status === selectedAction
        );
        setFilteredItems(filtered);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch properties");
      } finally {
        setLoading(false);
      }
    };
  
    fetchProperties();
  }, [selectedCategory, selectedAction]);
  

  useEffect(() => {
    if (selectedCategory) {
      const filtered = properties.filter(
        (item) => item.category?.id === selectedCategory
      );
      setFilteredItems(filtered);
    } else {
      setFilteredItems(properties);
    }
  }, [selectedCategory, properties]);

  return (
    <main className="space-y-8 bg-gray-50 min-h-screen">
      <Navbar />
      <div className="lg:pl-10">
        {/* Mobile Sidebar */}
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
            {!selectedCategory && (
              <div className="flex justify-center">
                
                <Image
                  src="/images/advertisement.jpg"
                  alt="Header Banner"
                  width={1000}
                  height={256}
                  className="object-cover rounded-xl shadow"
                />
              </div>
            )}

            {loading ? (
              <p className="text-gray-600">Loading properties...</p>
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : filteredItems.length === 0 ? (
              <NoResults />
            ) : (
              <>
                <Grid
                  items={filteredItems.map((item) => ({
                    id: item.id,
                    name: item.name,
                    price: `${item.price} ${item.currency}`,
                    status: item.status,
                    imageUrl: item.images ?? [], // fallback to empty array if missing
                    location: `${item.address.city}, ${item.address.country}`,
                    area: item.area ?? [],
                    beds: item.rooms?.bedrooms,
                    showers: item.rooms?.bathrooms,
                  }))}
                />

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
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
