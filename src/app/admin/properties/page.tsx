"use client";

import { useState } from "react";
import { PropertyFormDialog } from "@/components/admin/properties/property-form-dialog";
import { getPropertyColumns } from "./property-columns";
import { PropertyDataTable } from "./property-data-table";
import { Property } from "@/types/property.type";
import {
  useProperties,
  useCreateProperty,
  useUpdateProperty,
  useDeleteProperty,
  CreatePropertyPayload,
  UpdatePropertyPayload,
} from "@/hooks/properties/useProperties";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ErrorState from "@/components/shared/error-state";
import { isAxiosError } from "axios";

function getApiErrorMessage(error: unknown): string {
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    if (
      "response" in error &&
      error.response &&
      typeof error.response === "object" &&
      "data" in error.response &&
      error.response.data &&
      typeof error.response.data === "object" &&
      "message" in error.response.data &&
      typeof error.response.data.message === "string"
    ) {
      return error.response.data.message;
    }
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }
  }
  return "An unexpected error occurred.";
}

export default function PropertiesPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const {
    data: propertiesResponse,
    isLoading,
    error,
    refetch: refechProperty,
  } = useProperties({
    page: currentPage,
    limit,
    search: searchQuery,
    status: statusFilter,
    category: categoryFilter,
  });

  const { mutateAsync: deleteProperty, isPending: isDeletingProperty } =
    useDeleteProperty();

  const [deletePropertyId, setDeletePropertyId] = useState<string | null>(null);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Pagination info
  // const totalPages = propertiesResponse?.pagination?.totalPages || 1;
  // const totalItems = propertiesResponse?.pagination?.total || 0;
  // const properties = propertiesResponse?.data || [];

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = async (deletePropertyId: string) => {
    try {
      const res = await deleteProperty(deletePropertyId);

      if (res.code === 200) {
        toast.success("Deleted Successfully", {
          description:
            res.message || "The machinery has been removed from your list.",
        });
        refechProperty();
      } else {
        toast.error("Unexpected Server Response", {
          description: res.message || "Please try again later.",
        });
      }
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
    setCurrentPage(1);
  };

  if (isLoading) return <div className="p-6">Loading properties...</div>;
  if (error)
    return <ErrorState message={error.message} onRetry={refechProperty} />;

  return (
    <main className="p-6 space-y-6">
      <div className="flex flex-row items-center justify-between pb-2">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Properties</h1>
        </div>

        <Button
          onClick={() => {
            setEditingProperty(null);
            setIsDialogOpen(true);
          }}
        >
          <PlusCircle className="mr-2 h-4 w-4" /> Add Property
        </Button>
      </div>

      <PropertyFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        initialData={editingProperty}
        onSuccess={() => refechProperty()}
      />

      <AlertDialog
        open={!!deletePropertyId}
        onOpenChange={() => setDeletePropertyId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this property? This action cannot
              be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeletingProperty}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deletePropertyId) {
                  handleDeleteProperty(deletePropertyId);
                }
              }}
              className="bg-red-600 hover:bg-red-700"
              disabled={isDeletingProperty}
            >
              {isDeletingProperty ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <PropertyDataTable
        columns={getPropertyColumns(handleEditProperty, (id: string) =>
          setDeletePropertyId(id)
        )}
        data={propertiesResponse?.doc || []}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        categoryFilter={categoryFilter}
        setCategoryFilter={setCategoryFilter}
        totalItems={propertiesResponse?.result || 0}
        categories={[]}
        statuses={[]}
        clearAllFilters={clearAllFilters}
      />

      {/* Pagination */}
      {
        // propertiesResponse?.pagination && (
        // <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        //   {/* Items per page selector */}
        //   <div className="flex items-center gap-2">
        //     <span className="text-sm text-gray-600">Items per page:</span>
        //     <Select
        //       value={limit.toString()}
        //       onValueChange={(val) => {
        //         setLimit(Number(val));
        //         setCurrentPage(1);
        //       }}
        //       disabled={
        //         isCreatingProperty || isUpdatingProperty || isDeletingProperty
        //       }
        //     >
        //       <SelectTrigger className="w-[100px]">
        //         <SelectValue />
        //       </SelectTrigger>
        //       <SelectContent>
        //         {[10, 20, 50, 100].map((val) => (
        //           <SelectItem key={val} value={val.toString()}>
        //             {val}
        //           </SelectItem>
        //         ))}
        //       </SelectContent>
        //     </Select>
        //     <span className="text-sm text-gray-600">
        //       Showing {(currentPage - 1) * limit + 1} to{" "}
        //       {Math.min(currentPage * limit, totalItems)} of {totalItems} items
        //     </span>
        //   </div>
        //   {/* Page Navigation */}
        //   <div className="flex items-center gap-2">
        //     <Button
        //       variant="outline"
        //       size="icon"
        //       disabled={
        //         !propertiesResponse.pagination.hasPrevPage ||
        //         isCreatingProperty ||
        //         isUpdatingProperty ||
        //         isDeletingProperty
        //       }
        //       onClick={() => setCurrentPage(currentPage - 1)}
        //     >
        //       <ChevronLeft className="h-4 w-4" />
        //     </Button>
        //     {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
        //       const pageNum = i + 1;
        //       return (
        //         <Button
        //           key={pageNum}
        //           variant={currentPage === pageNum ? "default" : "outline"}
        //           size="icon"
        //           onClick={() => setCurrentPage(pageNum)}
        //           className="w-8 h-8"
        //           disabled={
        //             isCreatingProperty ||
        //             isUpdatingProperty ||
        //             isDeletingProperty
        //           }
        //         >
        //           {pageNum}
        //         </Button>
        //       );
        //     })}
        //     {totalPages > 5 && (
        //       <>
        //         <span className="px-2">...</span>
        //         <Button
        //           variant="outline"
        //           size="icon"
        //           onClick={() => setCurrentPage(totalPages)}
        //           className="w-8 h-8"
        //           disabled={
        //             isCreatingProperty ||
        //             isUpdatingProperty ||
        //             isDeletingProperty
        //           }
        //         >
        //           {totalPages}
        //         </Button>
        //       </>
        //     )}
        //     <Button
        //       variant="outline"
        //       size="icon"
        //       disabled={
        //         !propertiesResponse.pagination.hasNextPage ||
        //         isCreatingProperty ||
        //         isUpdatingProperty ||
        //         isDeletingProperty
        //       }
        //       onClick={() => setCurrentPage(currentPage + 1)}
        //     >
        //       <ChevronRight className="h-4 w-4" />
        //     </Button>
        //   </div>
        // </div>
        // )
      }
    </main>
  );
}
