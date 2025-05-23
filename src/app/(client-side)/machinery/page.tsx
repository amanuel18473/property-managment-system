"use client";
import { useState } from "react";
import ItemCard from "@/components/shared/item-card";
import ItemCardSkeleton from "@/components/shared/item-card-skeleto";
import { useMachineryList } from "@/hooks/machineries/useMachineries";
import EmptyState from "@/components/shared/empty-state";
import ErrorState from "@/components/shared/error-state";
import { useMachineryFilterContext } from "@/context/machinery-filter-provider";
import { Button } from "@/components/ui/button";

export default function MachineryListingPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(20);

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

  if (isError || error) {
    return (
      <ErrorState
        message={error?.message || "Failed to load machinery data"}
        onRetry={refetch}
      />
    );
  }

  return (
    <div className="container mx-auto px-4 ">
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
        <div className="place-self-end mt-8 flex justify-center items-center gap-2">
          <Button
            variant="outline"
            disabled={!machineryResponse?.pagination?.hasPrevPage}
            className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            Previous
          </Button>
          <span className="px-4 py-2 bg-blue-500 text-white rounded-lg">
            {machineryResponse.pagination.page}
          </span>
          <Button
            variant="outline"
            disabled={!machineryResponse?.pagination?.hasNextPage}
            className="px-4 py-2 border"
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
