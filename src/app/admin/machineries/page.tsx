"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  RefreshCcw,
  Filter,
  SlidersHorizontal,
} from "lucide-react";
import { getMachineryColumns } from "./machinery-columns";
import { MachineryDataTable } from "./machinery-data-table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MachineryFormDialog } from "@/components/admin/machineries/machinery-form-dialog";
import { AvailabilityType, MachineryItem } from "@/types/machinery.type";
import {
  useDeleteMachinery,
  useMachineryList,
} from "@/hooks/machineries/useMachineries";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { isAxiosError } from "axios";
import { useCategoryList } from "@/hooks/machineries/useMachineryCategory";

export default function MachineryPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMachinery, setEditingMachinery] =
    useState<MachineryItem | null>(null);
  const [deleteMachineryId, setDeleteMachineryId] = useState<string | null>(
    null
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const {
    data: machineryResponse,
    isLoading: isLoadingMachinery,
    isError: isErrorMachinery,
    error: errorMachinery,
    refetch: refetchMachinery,
    isFetching: isFetchingMachinery,
  } = useMachineryList({
    page: currentPage,
    limit: itemsPerPage,
    search: searchQuery,
  });

  const { data: categoryListResponse, isLoading: isLoadingCategory } =
    useCategoryList();

  const { mutateAsync: deleteMachinery, isPending: isDeletingMachinery } =
    useDeleteMachinery();

  useEffect(() => {
    if (machineryResponse?.pagination) {
      setItemsPerPage(machineryResponse?.pagination?.limit);
      setCurrentPage(machineryResponse?.pagination?.page);
    }
  }, [machineryResponse]);

  useEffect(() => {
    if (categoryListResponse) {
      console.log("categoryListResponse", categoryListResponse);
    }
  }, [categoryListResponse]);

  const statuses = useMemo(
    () => [
      AvailabilityType.Buy,
      AvailabilityType.Rent,
      AvailabilityType.Sold,
      AvailabilityType.Rented,
    ],
    []
  );

  const handleEditMachinery = (machinery: MachineryItem) => {
    setEditingMachinery(machinery);
    setIsDialogOpen(true);
  };

  const handleDeleteMachinery = async (machineryId: string) => {
    try {
      const res = await deleteMachinery({ id: machineryId });

      if (res.code === 200) {
        toast.success("Deleted Successfully", {
          description:
            res.message || "The machinery has been removed from your list.",
        });
        refetchMachinery();
      } else {
        toast.error("Unexpected Server Response", {
          description: res.message || "Please try again later.",
        });
      }
    } catch (error: unknown) {
      console.error("Delete machinery error:", error);

      if (isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An unexpected error occurred while deleting the machinery.";

        toast.error("Deletion Failed", {
          description: errorMessage,
        });
      } else if (error instanceof Error) {
        toast.error("Something Went Wrong", {
          description: error.message,
        });
      } else {
        toast.error("Unknown Error", {
          description: "Failed to delete machinery. Please try again.",
        });
      }
    } finally {
      setDeleteMachineryId(null);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter(null);
    setCategoryFilter(null);
  };

  const columns = getMachineryColumns(handleEditMachinery, (id: string) =>
    setDeleteMachineryId(id)
  );

  const activeFiltersCount = [searchQuery, statusFilter, categoryFilter].filter(
    Boolean
  ).length;

  return (
    <>
      <Card className="min-h-[calc(100vh-5rem)]">
        <CardHeader>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold">Machinery</CardTitle>
              {!isLoadingMachinery && (
                <p className="text-muted-foreground text-sm">
                  {machineryResponse?.pagination?.total || 0} total items
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <Popover open={showFilters} onOpenChange={setShowFilters}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="h-9 px-3">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge
                        className="ml-2 bg-primary text-primary-foreground"
                        variant="secondary"
                      >
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[280px] p-0" align="end">
                  <div className="p-4 border-b">
                    <h4 className="font-medium">Filter Machinery</h4>
                    <p className="text-sm text-muted-foreground">
                      Narrow down results with these filters
                    </p>
                  </div>
                </PopoverContent>
              </Popover>

              <Button
                variant="outline"
                onClick={() => refetchMachinery()}
                className="h-9"
              >
                <RefreshCcw className="mr-2 h-4 w-4" />
                {isFetchingMachinery ? "Refreshing..." : "Refresh"}
              </Button>

              <Button
                onClick={() => {
                  setEditingMachinery(null);
                  setIsDialogOpen(true);
                }}
                className="h-9"
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Machinery
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoadingMachinery ? (
            <div className="flex justify-center items-center p-8">
              <LoadingSpinner title="Loading machinery inventory..." />
            </div>
          ) : isErrorMachinery ? (
            <div className="text-center space-y-4 p-8 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-red-500 font-medium">
                Unable to load machinery data.
              </p>
              <p className="text-sm text-muted-foreground">
                {errorMachinery?.message || "An unexpected error occurred."}
              </p>
              <Button onClick={() => refetchMachinery()}>
                <RefreshCcw className="mr-2 h-4 w-4" /> Try again
              </Button>
            </div>
          ) : machineryResponse?.data?.length === 0 ? (
            <div className="text-center text-muted-foreground p-12 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <SlidersHorizontal className="h-12 w-12 mx-auto text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No machinery found</h3>
              <p className="text-sm max-w-md mx-auto mb-4">
                {activeFiltersCount > 0
                  ? "Try adjusting your filters or search query to see more results."
                  : "Your machinery inventory is empty. Add your first item to get started."}
              </p>
              {activeFiltersCount > 0 && (
                <Button variant="outline" onClick={clearAllFilters}>
                  Clear all filters
                </Button>
              )}
            </div>
          ) : (
            <MachineryDataTable
              columns={columns}
              data={machineryResponse?.data || []}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              itemsPerPage={itemsPerPage}
              setItemsPerPage={setItemsPerPage}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              totalItems={machineryResponse?.pagination?.total || 0}
              categories={categoryListResponse?.data || []}
              statuses={statuses}
              clearAllFilters={clearAllFilters}
            />
          )}
        </CardContent>
      </Card>

      <MachineryFormDialog
        initialData={editingMachinery}
        open={isDialogOpen}
        onOpenChange={() => {
          setEditingMachinery(null);
          setIsDialogOpen(false);
        }}
        onSuccess={() => {
          refetchMachinery();
        }}
      />

      <AlertDialog
        open={!!deleteMachineryId}
        onOpenChange={() => setDeleteMachineryId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The machinery will be permanently
              removed from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeletingMachinery}
              onClick={() => {
                if (deleteMachineryId) {
                  handleDeleteMachinery(deleteMachineryId);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeletingMachinery ? "Deleting..." : "Delete Machinery"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
