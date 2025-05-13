// properties-page.tsx
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { PropertyFormDialog } from "@/components/admin/property-form-dialog";
import { PlusCircle } from "lucide-react";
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
import { getPropertyColumns } from "./property-columns";
import { PropertyDataTable } from "./property-data-table";
import { PropertyItemss } from "@/types/property.type";
import { propertyItems } from "@/data/propertyData";

export default function PropertiesPage() {
  const [properties, setProperties] = useState<PropertyItemss[]>(propertyItems);

  const [editingProperty, setEditingProperty] = useState<PropertyItemss | null>(
    null
  );
  const [deletePropertyId, setDeletePropertyId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [cityFilter, setCityFilter] = useState<string | null>(null);

  // Derived categories and statuses from data
  const categories = useMemo(() => {
    return Array.from(new Set(properties.map((item) => item.city)));
  }, [properties]);

  const statuses = useMemo(() => {
    return Array.from(new Set(properties.map((item) => item.status)));
  }, [properties]);

  const handleSaveProperty = (data: Partial<PropertyItemss>) => {
    if (editingProperty) {
      // Update existing property
      setProperties(
        properties.map((prop) =>
          prop.id === editingProperty.id ? { ...prop, ...data } : prop
        )
      );
      setEditingProperty(null);
    } else {
      // Add new property
      const newProperty: PropertyItemss = {
        id: Math.random().toString(36).substr(2, 9),
        title: data.title || "",
        price: data.price || "",
        address: data.address || "",
        city: data.city || "",
        images: data.images || [],
        description: data.description || "",
        features: data.features || [],
        rating: data.rating || 0,
        views: data.views || 0,
        area: data.area || "",
        status: data.status || "Buy",
        agent: data.agent || {
          name: "",
          phone: "",
          email: "",
          company: "",
        },
      };
      setProperties([...properties, newProperty]);
    }
    setIsDialogOpen(false);
  };

  const handleEditProperty = (property: PropertyItemss) => {
    setEditingProperty(property);
    setIsDialogOpen(true);
  };

  const handleDeleteProperty = (propertyId: string) => {
    setProperties(properties.filter((prop) => prop.id !== propertyId));
    setDeletePropertyId(null);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter(null);
    setCityFilter(null);
  };

  // Apply global search filter
  const filteredData = useMemo(() => {
    if (!searchQuery && !statusFilter && !cityFilter) return properties;

    return properties.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.status.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = !statusFilter || item.status === statusFilter;
      const matchesCity = !cityFilter || item.city === cityFilter.toLowerCase();

      return matchesSearch && matchesStatus && matchesCity;
    });
  }, [properties, searchQuery, statusFilter, cityFilter]);

  const columns = getPropertyColumns(handleEditProperty, (id: string) =>
    setDeletePropertyId(id)
  );

  return (
    <main className="p-6 space-y-6">
      <div className="flex flex-row items-center justify-between pb-2">
        <h1 className="text-2xl font-bold">Properties</h1>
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

      <PropertyDataTable<PropertyItemss, unknown>
        columns={columns}
        data={filteredData}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        categoryFilter={cityFilter}
        setCategoryFilter={setCityFilter}
        totalItems={properties.length}
        categories={categories}
        statuses={statuses}
        clearAllFilters={clearAllFilters}
      />

      <PropertyFormDialog
        onSave={handleSaveProperty}
        initialData={editingProperty}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      <AlertDialog
        open={!!deletePropertyId}
        onOpenChange={() => setDeletePropertyId(null)}
      >
        <AlertDialogContent className="bg-white border border-slate-200 shadow-lg rounded-lg">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-bold text-slate-900">
              Are you sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-600">
              This action cannot be undone. This will permanently delete the
              property from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-slate-700 bg-white border-slate-300 hover:bg-slate-50">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deletePropertyId && handleDeleteProperty(deletePropertyId)
              }
              className="bg-rose-600 hover:bg-rose-700 text-white"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
