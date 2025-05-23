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
import {
  getAllProperties,
  getPropertiesByCategoryId,
} from "@/services/property-service";
import { useCategories } from "@/hooks/properties/useCategories";
import { useProperties } from "@/hooks/properties/useProperties";

export default function PropertyPage() {
  const [selectedAction, setSelectedAction] = useState<"buy" | "rent">("buy");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredItems, setFilteredItems] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // const { data: categoriesResponse, isLoading: isCategoriesLoading } =
  //   useCategories();
  // const { data: propertiesResponse, isLoading: isPropertiesLoading } =
  //   useProperties();

  // useEffect(() => {
  //   console.log("fetching property and category responses");
  //   console.log(categoriesResponse, propertiesResponse);
  // }, [categoriesResponse, propertiesResponse]);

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
        const filtered = data.filter((item) => item.status === selectedAction);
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
    setFilteredItems(properties);
  }, [properties]);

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
              <div className="flex flex-col items-center justify-center min-h-[300px]">
                <div className="text-3xl font-bold text-red-600 mb-2">Failed to fetch properties</div>
                <div className="text-base text-gray-700 mb-4 text-center max-w-md">
                  Sorry, we couldn&apos;t load the properties at this time. Please check your internet connection or try again later.<br />
                  If the problem persists, contact support.
                </div>
                <Button onClick={() => window.location.reload()} variant="destructive">
                  Retry
                </Button>
              </div>
            ) : filteredItems.length === 0 ? (
              <NoResults />
            ) : (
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
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
