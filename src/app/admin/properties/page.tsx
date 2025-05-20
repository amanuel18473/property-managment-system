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
} from "@/hooks/properties/useProperties";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function PropertiesPage() {
  
  const { data: properties = [], isLoading, error } = useProperties();
  const createPropertyMutation = useCreateProperty();
  const updatePropertyMutation = useUpdateProperty();
  const deletePropertyMutation = useDeleteProperty();

  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Only send required and provided optional fields
  const handleSaveProperty = (data: Partial<Property>) => {
    if (editingProperty) {
      // Ensure id is present for update
      updatePropertyMutation.mutate(
        { id: editingProperty.id, data: { ...data, id: editingProperty.id } as Property },
        {
          onSuccess: () => {
            setEditingProperty(null);
            setIsDialogOpen(false);
          },
        }
      );
    } else {
      createPropertyMutation.mutate(data, {
        onSuccess: () => setIsDialogOpen(false),
      });
    }
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = (propertyId: string) => {
    deletePropertyMutation.mutate(propertyId);
  };

  if (isLoading) return <p>Loading properties...</p>;
  if (error) return <p>Error loading properties: {error.message}</p>;

  return (
    <main className="p-6 space-y-6">
      <div className="flex flex-row items-center justify-between pb-2">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Property</h1>
        </div>
               

        <Button onClick={() => { setEditingProperty(null); setIsDialogOpen(true); }}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Property
        </Button>
      </div>

      <PropertyFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveProperty}
        initialData={editingProperty}
      />

      <PropertyDataTable<Property, unknown>
        columns={getPropertyColumns(handleEditProperty, handleDeleteProperty)}
        data={properties}
        searchQuery={""}
        setSearchQuery={() => {}}
        statusFilter={null}
        setStatusFilter={() => {}}
        categoryFilter={null}
        setCategoryFilter={() => {}}
        totalItems={properties.length}
        categories={[]}
        statuses={[]}
        clearAllFilters={() => {}}
      />
    </main>
  );
}
