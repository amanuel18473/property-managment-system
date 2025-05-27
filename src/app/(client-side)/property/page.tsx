"use client";

import { useEffect, useState } from "react";
import CategoryFilter from "@/components/CategoryFilter";
import Filters from "@/components/Filters";
import Grid from "@/components/Grid";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Navbar from "@/components/Navbar";
import NoResults from "@/components/NoResults";
import { Skeleton } from "@/components/ui/skeleton";
import { useProperties } from "@/hooks/properties/useProperties";

export default function PropertyPage() {
  const [limit] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const [search] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedAction, setSelectedAction] = useState<"sell" | "rent">("sell");

  const {
    data: propertiesResponse,
    isLoading,
    isError,
    error,
    isFetching,
  } = useProperties({
    page: currentPage,
    limit,
    search,
    category: selectedCategory || null,
    status: selectedAction === "sell" ? "Sell" : "Rent",
  });

  const totalResults = propertiesResponse?.result || 0;
  const properties = propertiesResponse?.doc || [];
  const totalPages = Math.ceil(totalResults / limit);
  const hasPrevPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1); // Reset to first page when changing category
  };

  if (isLoading) {
    return (
      <main className="space-y-8 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="container mx-auto p-4 space-y-4">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-[200px] w-[300px]" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[150px]" />
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="space-y-8 bg-gray-50 min-h-screen">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[300px] p-6 text-center">
          <h2 className="text-2xl font-semibold text-red-600 mb-2">
            Failed to fetch properties
          </h2>
          <p className="text-gray-700 mb-4 max-w-md">
            {error?.message ||
              "Something went wrong. Please check your connection or try again."}
          </p>
          <Button
            onClick={() => window.location.reload()}
            variant="destructive"
          >
            Retry
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="space-y-8 bg-gray-50 min-h-screen">
      <Navbar />
      <div className="lg:pl-10">
        {/* Mobile Sidebar */}
        <div className="lg:hidden px-4 pt-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 space-y-6 p-4">
              <CategoryFilter
                selectedCategory={selectedCategory}
                onSelect={handleCategorySelect}
              />
              <Filters
                selectedAction={selectedAction}
                setSelectedAction={setSelectedAction}
              />
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-8 pb-10">
          <aside className="w-80 hidden lg:block sticky top-6 self-start h-[calc(100vh-3rem)] overflow-y-auto pr-2 space-y-6">
            <CategoryFilter
              selectedCategory={selectedCategory}
              onSelect={handleCategorySelect}
            />
            <Filters
              selectedAction={selectedAction}
              setSelectedAction={setSelectedAction}
            />
          </aside>

          <div className="flex-1 space-y-8">
            {!properties.length ? (
              <NoResults />
            ) : (
              <>
                <div className={isFetching ? "opacity-50 pointer-events-none" : ""}>
                  <Grid items={properties} />
                </div>

                {/* Pagination */}
                <div className="flex justify-end items-center gap-2 mt-6">
                  <Button
                    variant="outline"
                    className="px-3 py-1 h-auto"
                    disabled={!hasPrevPage}
                    onClick={() => handlePageChange(currentPage - 1)}
                  >
                    Previous
                  </Button>

                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        className="px-3 py-1 h-auto"
                        onClick={() => handlePageChange(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}

                  <Button
                    variant="outline"
                    className="px-3 py-1 h-auto"
                    disabled={!hasNextPage}
                    onClick={() => handlePageChange(currentPage + 1)}
                  >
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
