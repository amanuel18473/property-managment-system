"use client";
import { useEffect, useState } from "react";
import ItemCard from "@/components/shared/item-card";
import ItemCardSkeleton from "@/components/shared/item-card-skeleto";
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

  const totalPages = machineryResponse?.pagination?.totalPages || 1;
  const totalItems = machineryResponse?.pagination?.total || 0;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLimitChange = (value: string) => {
    setLimit(Number(value));
    setCurrentPage(1); // Reset to first page when changing limit
  };

  useEffect(() => {
    if (machineryResponse) {
      setCurrentPage(machineryResponse?.pagination?.page || 1);
      setLimit(machineryResponse?.pagination?.limit || 20);
    }
  }, [machineryResponse]);

  if (isError || error) {
    return (
      <ErrorState
        message={error?.message || "Failed to load machinery data"}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="container mx-auto px-4">
      {isLoading && (
        <div className="flex flex-wrap gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <ItemCardSkeleton key={index} />
          ))}
        </div>
      )}

      {!isLoading &&
        (!machineryResponse?.data || machineryResponse.data.length === 0) && (
          <div className="text-center py-12">
            <EmptyState />
          </div>
        )}

      {!isLoading &&
        machineryResponse?.data &&
        machineryResponse.data.length > 0 && (
          <div className="flex flex-wrap gap-4">
            {machineryResponse.data.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

      {machineryResponse?.pagination && (
        <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Items per page:</span>
            <Select value={limit.toString()} onValueChange={handleLimitChange}>
              <SelectTrigger className="w-[100px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
                <SelectItem value="100">100</SelectItem>
              </SelectContent>
            </Select>
            <span className="text-sm text-gray-600">
              Showing {(currentPage - 1) * limit + 1} to{" "}
              {Math.min(currentPage * limit, totalItems)} of {totalItems} items
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              disabled={
                !machineryResponse?.pagination?.hasPrevPage || isLoading
              }
              onClick={() => handlePageChange(currentPage - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="icon"
                  disabled={isLoading}
                  onClick={() => handlePageChange(pageNum)}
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
                  disabled={isLoading}
                  onClick={() => handlePageChange(totalPages)}
                  className="w-8 h-8"
                >
                  {totalPages}
                </Button>
              </>
            )}

            <Button
              variant="outline"
              size="icon"
              disabled={
                !machineryResponse?.pagination?.hasNextPage || isLoading
              }
              onClick={() => handlePageChange(currentPage + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
