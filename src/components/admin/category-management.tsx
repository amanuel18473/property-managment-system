"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Category, CategoryType } from "@/types/category";
import { createCategory, getAllCategories, updateCategory } from "@/services/category.service";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedType, setSelectedType] = useState<CategoryType>("Property");
  const [categoryName, setCategoryName] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getAllCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const resetForm = () => {
    setCategoryName("");
    setEditingCategory(null);
    setIsDialogOpen(false);
  };

  const handleCreateCategory = async () => {
    try {
      console.log("Creating category with:", { categoryName, selectedType }); // Debug log
      const created = await createCategory(categoryName, selectedType);
      setCategories((prev) => [...prev, created]);
      resetForm();
    } catch (error) {
      type AxiosError = {
        response?: {
          data?: unknown;
          status?: number;
        };
        message?: string;
      };

      const axiosError = error as AxiosError;
      console.error("Create failed:", {
        message: axiosError.message || "Unknown error",
        response: axiosError.response?.data || "No response data",
        status: axiosError.response?.status || "No status",
        fullError: error, // Log the full error object for debugging
      });
      alert("Failed to create category. Please check the server.");
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setSelectedType(category.type);
    setIsDialogOpen(true);
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory || !editingCategory._id) {
      console.error("Editing category or its ID is missing.");
      return;
    }
    try {
      console.log("Updating category with:", { id: editingCategory._id, name: categoryName });
      const updated = await updateCategory(editingCategory._id, categoryName, selectedType);
      setCategories((prev) =>
        prev.map((cat) =>
          cat._id === editingCategory._id ? { ...cat, name: updated.name } : cat
        )
      );
      resetForm();
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update category. Please check the server.");
    }
  };

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
  };

  const filteredCategories = categories.filter((cat) => cat.type === selectedType);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Category Management</h2>

      <div className="flex items-center justify-between">
        <Tabs defaultValue={selectedType} onValueChange={(val) => setSelectedType(val as CategoryType)}>
          <TabsList>
            <TabsTrigger value="Property">Property</TabsTrigger>
            <TabsTrigger value="Machinery">Machinery</TabsTrigger>
          </TabsList>
        </Tabs>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingCategory ? "Edit Category" : "Create Category"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label>Category Type</Label>
                <Input value={selectedType} disabled />
              </div>
              <div className="grid gap-2">
                <Label>Category Name</Label>
                <Input
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  placeholder="Enter category name"
                />
              </div>
              <Button onClick={editingCategory ? handleUpdateCategory : handleCreateCategory}>
                {editingCategory ? "Update" : "Create"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

     <div className="grid gap-4">
  {filteredCategories.length === 0 ? (
    <p className="text-center text-muted-foreground py-4">No categories found</p>
  ) : (
    filteredCategories.map((category) => (
      <div
        key={category._id} // Use `_id` as the unique key
        className="flex items-center justify-between p-4 border rounded-lg"
      >
        <div>
          <p className="font-medium">{category.name}</p>
          <p className="text-sm text-muted-foreground capitalize">{category.type}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => handleEditCategory(category)}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(category.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    ))
  )}
</div>
    </div>
  );
}