"use client";

import { useState } from "react";
import { PropertyFormDialog } from "@/components/admin/property-form-dialog";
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

  const handleSaveProperty = (data: Partial<Property>) => {
    const payload: Property = {
      id: editingProperty?.id || Math.random().toString(36).substr(2, 9),
      name: data.name || "",
      type: data.type || "",
      status: data.status || "",
      price: data.price || 0,
      currency: data.currency || "USD",
      area: data.area || "",
      rooms: data.rooms || { total: 0, bedrooms: 0, bathrooms: 0 },
      agency: data.agency || { id: "", name: "", contact: { phone: "", email: "" } },
      description: data.description || "",
      address: data.address || { street: "", city: "", country: "" },
      additionalFeatures: data.additionalFeatures || [],
      location: data.location || { latitude: 0, longitude: 0 },
      category: data.category || { id: "", name: "" },
      images: data.images || [],
      furnished: data.furnished || "",
      floor: data.floor || 0,
      duration: data.duration || { startDate: new Date().toISOString(), endDate: new Date().toISOString() },
    };

    if (editingProperty) {
      // Update existing property
      updatePropertyMutation.mutate(
        { id: editingProperty.id, data: payload },
        {
          onSuccess: () => setEditingProperty(null),
        }
      );
    } else {
      // Add new property
      createPropertyMutation.mutate(payload);
    }
    setIsDialogOpen(false);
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
          <Button
            onClick={() => {
              // setEditingMachinery(null);
              setIsDialogOpen(true);
            }}
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Add Machinery
          </Button>
        </div>
      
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

      <PropertyFormDialog
        onSave={handleSaveProperty}
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </main>
  );
}
