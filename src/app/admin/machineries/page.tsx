"use client";

import { useState, useMemo, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  RefreshCcw,
  Filter,
  SlidersHorizontal,
  X,
  Search,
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
import { useDebounce } from "use-debounce";
import MachineryListLoading from "./loading";
import MachineryError from "./error";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

// Add type guard for error object
const getErrorStatusCode = (error: unknown): number | undefined => {
  if (isAxiosError(error)) {
    return error.response?.status;
  }
  return undefined;
};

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

  const [debouncedSearch] = useDebounce(searchQuery, 500);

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
    search: debouncedSearch,
    categoryId: categoryFilter || undefined,
    filters: statusFilter
      ? { [SearchFiltersParam.TYPE]: statusFilter }
      : undefined,
  });

  const {
    data: categoryListResponse,
    isLoading: isCategoriesLoading,
    isError: isCategoryError,
    error: categoryError,
  } = useCategoryList();

  const { mutateAsync: deleteMachinery, isPending: isDeletingMachinery } =
    useDeleteMachinery();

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
      await deleteMachinery({ id: machineryId });
      toast.success("Deleted Successfully", {
        description: "The machinery has been removed from your list.",
      });
      refetchMachinery();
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

  useEffect(() => {
    if (isErrorMachinery) {
      const errorMessage =
        errorMachinery?.message || "Failed to load machinery data";
      const statusCode = getErrorStatusCode(errorMachinery);

      if (statusCode === 404) {
        toast.error("Not Found", {
          description: "The requested machinery data could not be found.",
        });
      } else if (statusCode === 500) {
        toast.error("Server Error", {
          description:
            "There was a problem with the server. Please try again later.",
        });
      } else if (!navigator.onLine) {
        toast.error("No Internet Connection", {
          description: "Please check your internet connection and try again.",
        });
      } else {
        toast.error("Error", {
          description: errorMessage,
        });
      }
    }
  }, [isErrorMachinery, errorMachinery]);

  useEffect(() => {
    if (machineryResponse?.data?.[0]?.imageUrls) {
      // Handle image URLs if needed
    }
  }, [machineryResponse]);

  useEffect(() => {
    if (isCategoryError) {
      toast.error("Failed to load categories data.", {
        description: categoryError?.message || "Please try again later.",
      });
    }
  }, [isCategoryError, categoryError]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, statusFilter, categoryFilter]);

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
                  <div className="p-4 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <Select
                        value={categoryFilter || ""}
                        onValueChange={(value) => {
                          setCategoryFilter(value || null);
                          setCurrentPage(1);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Categories</SelectItem>
                          {isCategoriesLoading ? (
                            <Skeleton className="h-4 w-full" />
                          ) : (
                            categoryListResponse?.data.map((category) => (
                              <SelectItem key={category.id} value={category.id}>
                                {category.name}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Status</label>
                      <Select
                        value={statusFilter || ""}
                        onValueChange={(value) => {
                          setStatusFilter(value || null);
                          setCurrentPage(1);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Status</SelectItem>
                          {statuses.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              <Button
                variant="outline"
                onClick={() => refetchMachinery()}
                className="h-9"
                disabled={isFetchingMachinery}
              >
                <RefreshCcw
                  className={`mr-2 h-4 w-4 ${
                    isFetchingMachinery ? "animate-spin" : ""
                  }`}
                />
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
          {isErrorMachinery ? (
            <MachineryError
              message={errorMachinery?.message}
              onRetry={() => refetchMachinery()}
              statusCode={getErrorStatusCode(errorMachinery)}
            />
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
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search machineries... by name, location"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-8"
                    disabled={isFetchingMachinery}
                  />
                  {isFetchingMachinery && (
                    <div className="absolute right-2 top-2.5">
                      <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Select
                    value={categoryFilter || undefined}
                    onValueChange={(value) => {
                      setCategoryFilter(value === "all" ? null : value);
                      setCurrentPage(1);
                    }}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All categories</SelectItem>
                      {categoryListResponse?.data.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={statusFilter || undefined}
                    onValueChange={(value) => {
                      setStatusFilter(value === "all" ? null : value);
                      setCurrentPage(1);
                    }}
                  >
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All statuses</SelectItem>
                      {statuses.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.replace("_", " ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {(searchQuery || statusFilter || categoryFilter) && (
                    <Button
                      variant="outline"
                      onClick={clearAllFilters}
                      size="icon"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              {isLoadingMachinery ? (
                <MachineryListLoading />
              ) : (
                <MachineryDataTable
                  columns={columns}
                  data={machineryResponse?.data || []}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                  searchQuery={searchQuery}
                  statusFilter={statusFilter}
                  categoryFilter={categoryFilter}
                  totalItems={machineryResponse?.pagination?.total || 0}
                />
              )}
            </div>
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
