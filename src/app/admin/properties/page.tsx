"use client";

import { useState } from "react";
import { PropertyFormDialog } from "@/components/admin/properties/property-form-dialog";
import { getPropertyColumns } from "./property-columns";
import { PropertyDataTable } from "./property-data-table";
import { Property } from "@/types/property.type";
import {
  useProperties,
  useDeleteProperty,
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
import ErrorState from "@/components/shared/error-state";
import { isAxiosError } from "axios";
import LoadingSpinner from "@/components/LoadingSpinner";

function getHumanReadableErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const serverMessage = error.response?.data?.message;
    if (serverMessage) {
      // Convert server messages to more human-readable format
      const messageMap: Record<string, string> = {
        "Property not found": "The property you're looking for doesn't exist.",
        "Invalid property data": "The property information provided is invalid.",
        "Unauthorized access": "You don't have permission to perform this action.",
        "Server error": "Something went wrong on our end. Please try again later.",
      };
      return messageMap[serverMessage] || serverMessage;
    }
    return "Unable to connect to the server. Please check your internet connection.";
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred. Please try again.";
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
    refetch: refetchProperty,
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

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = async (deletePropertyId: string) => {
    try {
      await deleteProperty(deletePropertyId);
      toast.success("Property deleted successfully");
      refetchProperty();
    } catch (error) {
      const errorMessage = getHumanReadableErrorMessage(error);
      toast.error("Failed to delete property", {
        description: errorMessage,
      });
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner 
          title="Loading Properties" 
          message="Please wait while we fetch your property listings"
        />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState 
        message={getHumanReadableErrorMessage(error)} 
        onRetry={refetchProperty} 
      />
    );
  }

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
        onSuccess={() => refetchProperty()}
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
    </main>
  );
}
