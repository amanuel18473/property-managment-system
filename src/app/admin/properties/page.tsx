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

const getErrorStatusCode = (error: unknown): number | undefined => {
  if (isAxiosError(error)) return error.response?.status;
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
    status: statusFilter ?? undefined,
    category: categoryFilter ?? undefined,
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
        description: "The property has been removed.",
      });

      refetchProperties();
    } catch (error: unknown) {
      console.error(error);

      if (isAxiosError(error)) {
        toast.error("Deletion Failed", {
          description:
            error.response?.data?.message ||
            error.message ||
            "Delete failed",
        });
      } else {
        toast.error("Error", { description: "Unexpected failure" });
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

  const columns = getPropertyColumns(
    handleEditProperty,
    (id) => setDeletePropertyId(id)
  );

  const activeFiltersCount = [
    searchQuery,
    statusFilter,
    categoryFilter,
  ].filter(Boolean).length;

  useEffect(() => {
    if (isErrorProperties) {
      toast.error(
        errorProperties?.message ?? "Failed to load data"
      );
    }
  }, [isErrorProperties, errorProperties]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, statusFilter, categoryFilter]);

  return (
    <>
      <Card className="min-h-[calc(100vh-5rem)]">

        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between gap-4">

            <div>
              <CardTitle className="text-2xl font-bold">Properties</CardTitle>
              {!isLoadingProperties && (
                <p className="text-sm">
                  {propertiesResponse?.result || 0} total items
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-3">

              {/* FILTER BUTTON */}
              <Popover open={showFilters} onOpenChange={setShowFilters}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="h-9">
                    <Filter className="h-4 w-4 mr-2" />
                    Filters
                    {activeFiltersCount > 0 && (
                      <Badge className="ml-2">{activeFiltersCount}</Badge>
                    )}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-72">

                  {/* CATEGORY FILTER */}
                  <div className="space-y-2 mb-3">
                    <label className="text-sm">Category</label>
                    <Select
                      value={categoryFilter ?? "all"}
                      onValueChange={(value) =>
                        setCategoryFilter(value === "all" ? null : value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        {categories?.map((c) => (
                          <SelectItem key={c._id} value={c._id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* STATUS FILTER */}
                  <div className="space-y-2">
                    <label className="text-sm">Status</label>
                    <Select
                      value={statusFilter ?? "all"}
                      onValueChange={(value) =>
                        setStatusFilter(value === "all" ? null : value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All</SelectItem>
                        {statuses.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                </PopoverContent>
              </Popover>

              {/* REFRESH */}
              <Button
                variant="outline"
                onClick={refetchProperties}
                disabled={isFetchingProperties}
              >
                <RefreshCcw
                  className={`mr-2 h-4 w-4 ${
                    isFetchingProperties && "animate-spin"
                  }`}
                />
                Refresh
              </Button>

              {/* ADD PROPERTY */}
              <Button
                onClick={() => {
                  setEditingProperty(null);
                  setIsDialogOpen(true);
                }}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Property
              </Button>

            </div>
          </div>
        </CardHeader>

        <CardContent>

          {/* ERROR */}

          {isErrorProperties && (
            <div className="text-center p-10">
              <SlidersHorizontal className="mx-auto h-12 w-12" />
              <p>Error loading data</p>
              <Button onClick={refetchProperties}>Try again</Button>
            </div>
          )}

          {/* EMPTY */}

          {!isErrorProperties &&
            propertiesResponse?.data?.length === 0 && (
              <div className="text-center p-10">
                <p>No properties found</p>
                {activeFiltersCount > 0 && (
                  <Button onClick={clearAllFilters}>
                    Clear filters
                  </Button>
                )}
              </div>
            )}

          {/* MAIN TABLE */}

          {!isErrorProperties &&
            propertiesResponse?.data?.length > 0 && (
              <>
                {/* SEARCH BAR */}
                <div className="flex gap-3 mb-3">

                  <div className="relative flex-1">
                    <Search className="absolute left-2 top-2 h-4 w-4" />
                    <Input
                      className="pl-8"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  {(searchQuery ||
                    categoryFilter ||
                    statusFilter) && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={clearAllFilters}
                    >
                      <X />
                    </Button>
                  )}

                </div>

                {/* TABLE */}

                <PropertyDataTable
                  columns={columns}
                  data={propertiesResponse.data}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  itemsPerPage={itemsPerPage}
                  setItemsPerPage={setItemsPerPage}
                  totalItems={propertiesResponse.result}
                />

              </>
            )}

        </CardContent>
      </Card>

      {/* DIALOGS */}

      <PropertyFormDialog
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={() => setIsDialogOpen(false)}
        onSuccess={refetchProperties}
      />

      <AlertDialog
        open={!!deletePropertyId}
        onOpenChange={() => setDeletePropertyId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property?</AlertDialogTitle>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deletePropertyId &&
                handleDeleteProperty(deletePropertyId)
              }
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
