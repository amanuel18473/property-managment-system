"use client";
import { useState } from "react";
import ItemCard from "@/components/shared/machinery/machinery-item-card";
import ItemCardSkeleton from "@/components/loading-skeleton/item-card-skeleto";
import { useMachineryList, useMachineryListWithoutCategory } from "@/hooks/machineries/useMachineries";
import EmptyState from "@/components/shared/empty-state";
import ErrorState from "@/components/shared/error-state";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Sidebar from "./@sidebar/page";
import Contactform from "../property/contact_us_form";
import TrustMap from "../property/trust_tech_map_location";

export default function MachineryListingPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(20);

  const { selectedCategory, selectedSubCategories } =
    useMachineryFilterContext();

  const {
    data: machineryResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useMachineryListWithoutCategory({
    page: currentPage,
    limit,
    categoryId: selectedCategory?.id,
    subcategory: selectedSubCategories,
  });

  const totalPages = machineryResponse?.pagination?.totalPages || 1;
  const totalItems = machineryResponse?.pagination?.total || 0;
  const machineryData = machineryResponse?.data || [];

  if (isError || error) {
    return (
      <div className="w-full px-2 sm:px-4 lg:px-6">
        <ErrorState
          message={error?.message || "Failed to load machinery data"}
          onRetry={refetch}
        />
      </div>
    );
  }

  if (isLoading || !machineryResponse || !Array.isArray(machineryData)) {
    return (
      <div className="w-full flex flex-col items-center">
        <div className="w-full h-70 bg-gray-100"></div>
        <div className="w-[80%] flex justify-center h-20 border shadow-lg p-20 rounded-lg -mt-20 bg-gray-100"></div>
        {/* Loading skeleton grid */}
        <div className="grid ml-10 mt-20 grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {Array.from({ length: limit }).map((_, index) => (
            <ItemCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (machineryData.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-12 sm:py-16 lg:py-20 px-4">
        <EmptyState />
      </div>
    );
  }

  // Calculate visible page numbers for pagination
  const getVisiblePages = () => {
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* Results header - Mobile */}
      <div className="block sm:hidden">
        <p className="text-sm text-gray-600 px-2 ml-15">
          {totalItems} results found
        </p>
      </div>

      <div
        className="flex flex-col items-center justify-center h-200 bg-black/70 bg-center w-full rounded-sm mt-1 bg-bla-50"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
          url('https://sobharealty.com/sites/default/files/styles/webp/public/2024-08/1440x726_7.jpg.webp?itok=QuoyGni-')`, // Put your image in the public/ folder
        }}
      >
        <h1 className="text-white text-4xl md:text-5xl font-bold text-center">
          Trust Property Management
        </h1>
        <h2 className="text-white font-medium mt-5">
          we handle the detail, you reap the benefit
        </h2>
      </div>

      {/* Black Overlay */}
      <div className="flex flex-col transform scale-90  -mt-40 w-full items-center justify-center mb-5 overflow-x-auto">
        <Card className="w-[95%] h-auto sm:h-auto shadow-lg rounded-lg">
          <CardContent className="px-2 py-5 flex justify-center items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="flex w-fulll justify-center items-center border-r-2">
                <h1 className="font-poppins   text-3xl ">
                  Luxury Villas for Sale in Dubai, UAE
                </h1>
              </div>
              <div className="px-7 text-md">
                Sobha Realty presents an exclusive selection of villas in Dubai,
                each an epitome of refined luxury and elegance. These aren’t
                merely homes; they are masterfully crafted sanctuaries, designed
                to enhance and elevate your lifestyle to new heights. Discover
                your dream villa in UAE with Sobha Realty, where every detail
                reflects an unparalleled commitment to excellence.
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col transform scale-90  mt-10 w-full items-center justify-center mb-5 overflow-x-auto">
        <Card className="w-[95%] shadow-lg h-auto sm:h-auto">
          <CardHeader>
            <CardTitle>
              <Sidebar />
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Machinery Grid */}
      <div className="flex justify-center items-center w-full">
        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-7 lg:gap-18   xl:gap-32">
          {machineryData.map((item,index) => (
            <ItemCard key={index} item={item} />
          ))}
        </div>
      </div>

      {/* Pagination */}
      {machineryResponse?.pagination && totalPages > 1 && (
        <div className="space-y-4 sm:space-y-0">
          {/* Mobile-first pagination info */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            {/* Items per page and info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-600 whitespace-nowrap">Show:</span>
                <Select
                  value={limit.toString()}
                  onValueChange={(val) => {
                    setLimit(Number(val));
                    setCurrentPage(1);
                  }}
                >
                  <SelectTrigger className="w-20 h-8 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10">10</SelectItem>
                    <SelectItem value="20">20</SelectItem>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Results info */}
              <div className="text-xs sm:text-sm text-gray-600">
                <span className="hidden sm:inline">Showing </span>
                <span className="font-medium">
                  {(currentPage - 1) * limit + 1}-
                  {Math.min(currentPage * limit, totalItems)}
                </span>
                <span className="hidden sm:inline"> of </span>
                <span className="sm:hidden">/</span>
                <span className="font-medium">{totalItems}</span>
                <span className="hidden sm:inline"> items</span>
              </div>
            </div>

            {/* Page navigation */}
            <div className="flex items-center justify-center sm:justify-end gap-1 sm:gap-2 w-full sm:w-auto">
              {/* Previous button */}
              <Button
                variant="outline"
                size="sm"
                disabled={!machineryResponse.pagination.hasPrevPage}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="h-8 w-8 p-0"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>

              {/* Page numbers - responsive display */}
              <div className="flex items-center gap-1">
                {/* Show first page if not in visible range */}
                {visiblePages[0] > 1 && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(1)}
                      className="h-8 w-8 p-0 text-xs"
                    >
                      1
                    </Button>
                    {visiblePages[0] > 2 && (
                      <span className="px-1 text-gray-400 text-sm">...</span>
                    )}
                  </>
                )}

                {/* Visible page numbers */}
                {visiblePages.map((pageNum) => (
                  <Button
                    key={pageNum}
                    variant={currentPage === pageNum ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(pageNum)}
                    className="h-8 w-8 p-0 text-xs"
                  >
                    {pageNum}
                  </Button>
                ))}

                {/* Show last page if not in visible range */}
                {visiblePages[visiblePages.length - 1] < totalPages && (
                  <>
                    {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
                      <span className="px-1 text-gray-400 text-sm">...</span>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(totalPages)}
                      className="h-8 w-8 p-0 text-xs"
                    >
                      {totalPages}
                    </Button>
                  </>
                )}
              </div>

              {/* Next button */}
              <Button
                variant="outline"
                size="sm"
                disabled={!machineryResponse.pagination.hasNextPage}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="h-8 w-8 p-0"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 items-start mt-15 justify-center">
        <div className="col-span-1 justify-center mt-20 ml-10">
          <h1 className="font-bold text-lg">
            WE’D LOVE TO Hear From You,contact us!
          </h1>
        </div>
        <div className="col-span-2 items-end justify-end ">
          <Contactform itemType="Machinery" />
        </div>
        <div className="w-full"></div>
      </div>
      <TrustMap />
    </div>
  );
}
