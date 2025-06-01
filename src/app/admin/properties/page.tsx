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
import { getPropertyColumns } from "./property-columns";
import { PropertyDataTable } from "./property-data-table";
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
import { PropertyFormDialog } from "@/components/admin/properties/property-form-dialog";
import { Property } from "@/types/property.type";
import {
  useProperties,
  useDeleteProperty,
} from "@/hooks/properties/useProperties";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { isAxiosError } from "axios";
import { useDebounce } from "use-debounce";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories } from "@/hooks/properties/useCategories";

// Add type guard for error object
const getErrorStatusCode = (error: unknown): number | undefined => {
  if (isAxiosError(error)) {
    return error.response?.status;
  }
  return undefined;
};

export default function PropertiesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [deletePropertyId, setDeletePropertyId] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const [debouncedSearch] = useDebounce(searchQuery, 500);

  const {
    data: propertiesResponse,
    isLoading: isLoadingProperties,
    isError: isErrorProperties,
    error: errorProperties,
    refetch: refetchProperties,
    isFetching: isFetchingProperties,
  } = useProperties({
    page: currentPage,
    limit: itemsPerPage,
    search: debouncedSearch,
    status: statusFilter || undefined,
    category: categoryFilter || undefined,
  });

  const { mutateAsync: deleteProperty, isPending: isDeletingProperty } =
    useDeleteProperty();

  const statuses = useMemo(
    () => ["Sell", "Rent", "Sold", "Rented"],
    []
  );

  const { data: categories, isLoading: isLoadingCategories } = useCategories();

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = async (propertyId: string) => {
    try {
      await deleteProperty(propertyId);
      toast.success("Deleted Successfully", {
        description: "The property has been removed from your list.",
      });
      refetchProperties();
    } catch (error: unknown) {
      console.error("Delete property error:", error);

      if (isAxiosError(error)) {
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "An unexpected error occurred while deleting the property.";

        toast.error("Deletion Failed", {
          description: errorMessage,
        });
      } else if (error instanceof Error) {
        toast.error("Something Went Wrong", {
          description: error.message,
        });
      } else {
        toast.error("Unknown Error", {
          description: "Failed to delete property. Please try again.",
        });
      }
    } finally {
      setDeletePropertyId(null);
    }
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter(null);
    setCategoryFilter(null);
  };

  const columns = getPropertyColumns(handleEditProperty, (id: string) =>
    setDeletePropertyId(id)
  );

  const activeFiltersCount = [searchQuery, statusFilter, categoryFilter].filter(
    Boolean
  ).length;

  useEffect(() => {
    if (isErrorProperties) {
      const errorMessage =
        errorProperties?.message || "Failed to load property data";
      const statusCode = getErrorStatusCode(errorProperties);

      if (statusCode === 404) {
        toast.error("Not Found", {
          description: "The requested property data could not be found.",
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
  }, [isErrorProperties, errorProperties]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, statusFilter, categoryFilter]);

  return (
    <>
      <Card className="min-h-[calc(100vh-5rem)]">
        <CardHeader>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-2xl font-bold">Properties</CardTitle>
              {!isLoadingProperties && (
                <p className="text-muted-foreground text-sm">
                  {propertiesResponse?.result || 0} total items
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
                    <h4 className="font-medium">Filter Properties</h4>
                    <p className="text-sm text-muted-foreground">
                      Narrow down results with these filters
                    </p>
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Category</label>
                      <Select
                        value={categoryFilter || "all"}
                        onValueChange={(value) => {
                          setCategoryFilter(value === "all" ? null : value);
                          setCurrentPage(1);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Categories</SelectItem>
                          {categories?.map((category) => (
                            <SelectItem key={category._id} value={category._id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Status</label>
                      <Select
                        value={statusFilter || "all"}
                        onValueChange={(value) => {
                          setStatusFilter(value === "all" ? null : value);
                          setCurrentPage(1);
                        }}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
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
                onClick={() => refetchProperties()}
                className="h-9"
                disabled={isFetchingProperties}
              >
                <RefreshCcw
                  className={`mr-2 h-4 w-4 ${
                    isFetchingProperties ? "animate-spin" : ""
                  }`}
                />
                {isFetchingProperties ? "Refreshing..." : "Refresh"}
              </Button>

              <Button
                onClick={() => {
                  setEditingProperty(null);
                  setIsDialogOpen(true);
                }}
                className="h-9"
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Property
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isErrorProperties ? (
            <div className="text-center text-muted-foreground p-12 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <SlidersHorizontal className="h-12 w-12 mx-auto text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">Error loading properties</h3>
              <p className="text-sm max-w-md mx-auto mb-4">
                {errorProperties?.message || "An unexpected error occurred"}
              </p>
              <Button variant="outline" onClick={() => refetchProperties()}>
                Try Again
              </Button>
            </div>
          ) : propertiesResponse?.data?.length === 0 ? (
            <div className="text-center text-muted-foreground p-12 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div className="mb-4">
                <SlidersHorizontal className="h-12 w-12 mx-auto text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-2">No properties found</h3>
              <p className="text-sm max-w-md mx-auto mb-4">
                {activeFiltersCount > 0
                  ? "Try adjusting your filters or search query to see more results."
                  : "Your property inventory is empty. Add your first item to get started."}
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
                    placeholder="Search properties... by name, location"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-8"
                    disabled={isFetchingProperties}
                  />
                  {isFetchingProperties && (
                    <div className="absolute right-2 top-2.5">
                      <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Select
                                      value={categoryFilter || "all"}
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
                                        {categories?.map((category) => (
                                          <SelectItem key={category._id} value={category._id}>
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

              {isLoadingProperties ? (
                <div className="border rounded-lg">
                  <div className="overflow-auto">
                    <div className="border-b">
                      <div className="grid grid-cols-8 gap-4 p-4">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <Skeleton key={i} className="h-4 w-full" />
                        ))}
                      </div>
                    </div>
                    <div className="divide-y">
                      {Array.from({ length: 4 }).map((_, rowIndex) => (
                        <div key={rowIndex} className="grid grid-cols-8 gap-4 p-4">
                          {Array.from({ length: 8 }).map((_, colIndex) => (
                            <div key={colIndex} className="flex items-center gap-2">
                              {colIndex === 0 && (
                                <Skeleton className="h-14 w-14 rounded-md" />
                              )}
                              <Skeleton className="h-4 w-full" />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <PropertyDataTable
                  columns={columns}
                  data={propertiesResponse?.data || []}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                  searchQuery={searchQuery}
                  statusFilter={statusFilter}
                  categoryFilter={categoryFilter}
                  totalItems={propertiesResponse?.result || 0}
                />
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <PropertyFormDialog
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={() => {
          setEditingProperty(null);
          setIsDialogOpen(false);
        }}
        onSuccess={() => {
          refetchProperties();
        }}
      />

      <AlertDialog
        open={!!deletePropertyId}
        onOpenChange={() => setDeletePropertyId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The property will be permanently
              removed from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isDeletingProperty}
              onClick={() => {
                if (deletePropertyId) {
                  handleDeleteProperty(deletePropertyId);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeletingProperty ? "Deleting..." : "Delete Property"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
