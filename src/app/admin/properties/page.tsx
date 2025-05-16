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
      type: data.type || "Apartment",
      status: data.status || "rent",
      price: data.price || 9500,
      currency: data.currency || "ETB",
      area: data.area || "110",
      rooms: data.rooms || { total: 4, bedrooms: 2, bathrooms: 2 },
      agency: data.agency || { id: "681cfe6fdea1d9654f57b8df", name: "", contact: { phone: "", email: "" } },
      description: data.description || "Modern apartment with city view, close to main road.",
      address: data.address || { street: "Bole Road", city: "Addis Ababa", country: "Ethiopia" },
      additionalFeatures: data.additionalFeatures || ["balcony", "elevator", "parking"],
      location:data.location || "https://www.google.com/maps/place/9.0342,38.7469",
      category: data.category || { id: "6824403e1184b7521c7f70be", name: "" },
      images: data.images || ["image1", "image2"],
      furnished: data.furnished || "fully furnished",
      floor: data.floor || 5,
      duration: data.duration || { startDate: "2025-05-15T00:00:00.000Z", endDate: "2026-05-15T00:00:00.000Z" },
    };

    if (editingProperty) {
      updatePropertyMutation.mutate(
        { id: editingProperty.id, data: payload },
        {
          onSuccess: () => setEditingProperty(null),
        }
      );
    } else {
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
        <Button onClick={() => setIsDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Property
        </Button>
      </div>

      <PropertyFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSave={handleSaveProperty}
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

      <PropertyFormDialog
        onSave={handleSaveProperty}
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />
    </main>
  );
}
