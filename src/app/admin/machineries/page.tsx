"use client";

import { useState, useMemo } from "react";
import { demoMachineryData, MachineryItem } from "@/type/machinery.interface";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ProductDialog } from "@/components/admin/product-dialog";
import { getColumns } from "./columns";
import { DataTable } from "./data-table";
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

export default function MachineryPage() {
  const [editingMachinery, setEditingMachinery] =
    useState<MachineryItem | null>(null);
  const [deleteMachineryId, setDeleteMachineryId] = useState<string | null>(
    null
  );
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [machineries, setMachineries] = useState(demoMachineryData);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  // Derived categories and statuses from data
  const categories = useMemo(() => {
    return Array.from(new Set(machineries.map((item) => item.category)));
  }, [machineries]);

  const statuses = useMemo(() => {
    return Array.from(new Set(machineries.map((item) => item.status)));
  }, [machineries]);

  const handleSaveMachinery = (data: any) => {
    if (editingMachinery) {
      // Update existing machinery
      setMachineries(
        machineries.map((mach) =>
          mach.id === editingMachinery.id ? { ...mach, ...data } : mach
        )
      );
      setEditingMachinery(null);
    } else {
      // Add new machinery
      const newMachinery = {
        id: Math.random().toString(36).substr(2, 9),
        ...data,
      };
      setMachineries([...machineries, newMachinery]);
    }
    setIsDialogOpen(false);
  };

  const handleEditMachinery = (machinery: MachineryItem) => {
    setEditingMachinery(machinery);
    setIsDialogOpen(true);
  };

  const handleDeleteMachinery = (machineryId: string) => {
    setMachineries(machineries.filter((mach) => mach.id !== machineryId));
    setDeleteMachineryId(null);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStatusFilter(null);
    setCategoryFilter(null);
  };

  // Apply global search filter
  const filteredData = useMemo(() => {
    if (!searchQuery && !statusFilter && !categoryFilter) return machineries;

    return machineries.filter((item) => {
      const matchesSearch =
        searchQuery === "" ||
        Object.values(item).some(
          (value) =>
            typeof value === "string" &&
            value.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesStatus = !statusFilter || item.status === statusFilter;
      const matchesCategory =
        !categoryFilter || item.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [machineries, searchQuery, statusFilter, categoryFilter]);

  // Get columns with handlers passed in
  const columns = getColumns(handleEditMachinery, (id: string) =>
    setDeleteMachineryId(id)
  );

  return (
    <main className="p-6 space-y-6">
      <div>
        <div className="flex flex-row items-center justify-between pb-2">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Machinery</h1>
          </div>
          <Button
            onClick={() => {
              setEditingMachinery(null);
              setIsDialogOpen(true);
            }}
            className="bg-green-600 hover:bg-green-700"
          >
            <PlusCircle className="mr-2 h-4 w-4" /> Add Machinery
          </Button>
        </div>

        <div>
          <DataTable
            columns={columns}
            data={filteredData}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            totalItems={machineries.length}
            categories={categories}
            statuses={statuses}
            clearAllFilters={clearAllFilters}
          />
        </div>
      </div>

      <ProductDialog
        type="machinery"
        onSave={handleSaveMachinery}
        initialData={editingMachinery}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
      />

      <AlertDialog
        open={!!deleteMachineryId}
        onOpenChange={() => setDeleteMachineryId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              machinery from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() =>
                deleteMachineryId && handleDeleteMachinery(deleteMachineryId)
              }
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
