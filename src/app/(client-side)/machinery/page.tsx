"use client";
import { useState } from "react";
import ItemCard from "@/components/shared/item-card";
import ItemCardSkeleton from "@/components/loading-skeleton/item-card-skeleto";
import { useMachineryList } from "@/hooks/machineries/useMachineries";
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
  } = useMachineryList({
    page: currentPage,
    limit,
    categoryId: selectedCategory?.id,
    subcategory: selectedSubCategories,
  });

  // Pagination info
  const totalPages = machineryResponse?.pagination?.totalPages || 1;
  const totalItems = machineryResponse?.pagination?.total || 0;

  // ----- Early Returns -----
  if (isError || error) {
    return (
      <ErrorState
        message={error?.message || "Failed to load machinery data"}
        onRetry={refetch}
      />
    );
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <ItemCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  const machineryData = machineryResponse?.data || [];

  if (machineryData.length === 0) {
    return (
      <div className="container mx-auto px-4 text-center py-12">
        <EmptyState />
      </div>
    );
  }

  // ----- Main Render -----
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-wrap gap-4">
        {machineryData.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {/* Pagination */}
      {machineryResponse?.pagination && (
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Items per page selector */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Items per page:</span>
            <Select
              value={limit.toString()}
              onValueChange={(val) => {
                setLimit(Number(val));
                setCurrentPage(1);
              }}
            >
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[10, 20, 50, 100].map((val) => (
                  <SelectItem key={val} value={val.toString()}>
                    {val}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-600">
              Showing {(currentPage - 1) * limit + 1} to{" "}
              {Math.min(currentPage * limit, totalItems)} of {totalItems} items
            </span>
          </div>

          {/* Page Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              disabled={!machineryResponse.pagination.hasPrevPage}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Static page buttons (improve with dynamic logic later) */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="icon"
                  onClick={() => setCurrentPage(pageNum)}
                  className="w-8 h-8"
                >
                  {pageNum}
                </Button>
              );
            })}

            {totalPages > 5 && (
              <>
                <span className="px-2">...</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setCurrentPage(totalPages)}
                  className="w-8 h-8"
                >
                  {totalPages}
                </Button>
              </>
            )}

            <Button
              variant="outline"
              size="icon"
              disabled={!machineryResponse.pagination.hasNextPage}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
