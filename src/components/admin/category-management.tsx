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
import {
  createCategory,
  getAllCategories,
  updateCategory,
  deleteCategory,
} from "@/services/category.service";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LoadingSpinner from "@/components/LoadingSpinner";
import { toast } from "sonner";

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedType, setSelectedType] = useState<CategoryType>("Property");
  const [categoryName, setCategoryName] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string>("");

  const fetchCategories = async () => {
    setIsLoading(true);
    setFetchError("");
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (error: unknown) {
      let message = "Failed to fetch categories. Please try again later.";
      const isNetworkError =
        typeof error === "object" &&
        error !== null &&
        (("message" in error &&
          typeof (error as { message?: unknown }).message === "string" &&
          (error as { message: string }).message === "Network Error") ||
          ("code" in error &&
            typeof (error as { code?: unknown }).code === "string" &&
            (error as { code: string }).code === "ERR_NETWORK"));
      if (isNetworkError || !window.navigator.onLine) {
        message =
          "No internet connection. Please check your network and try again.";
      }
      setFetchError(message);
      toast.error(message);
      console.error("Failed to fetch categories:", error);
    } finally {
      setIsLoading(false); // hide spinner
    }
  };
  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setCategoryName("");
    setEditingCategory(null);
    setIsDialogOpen(false);
  };

  const handleCreateCategory = async () => {
    setIsLoading(true);
    try {
      console.log("Creating category with:", { categoryName, selectedType }); // Debug log
      const created = await createCategory(categoryName, selectedType);
      setCategories((prev) => [...prev, created]);
      resetForm();
      await fetchCategories();
    } catch (error: unknown) {
      let message = "Failed to create category. Please check the server.";
      const isNetworkError =
        typeof error === "object" &&
        error !== null &&
        (("message" in error &&
          typeof (error as { message?: unknown }).message === "string" &&
          (error as { message: string }).message === "Network Error") ||
          ("code" in error &&
            typeof (error as { code?: unknown }).code === "string" &&
            (error as { code: string }).code === "ERR_NETWORK"));
      if (isNetworkError || !window.navigator.onLine) {
        message =
          "No internet connection. Please check your network and try again.";
      }
      toast.error(message);
      console.error("Create failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setSelectedType(category.type);
    setIsDialogOpen(true);
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory || !editingCategory._id) return;
    setIsLoading(true);
    try {
      await updateCategory(editingCategory._id, categoryName, selectedType);
      resetForm();
      await fetchCategories();
    } catch (error: unknown) {
      let message = "Failed to update category. Please check the server.";
      const isNetworkError =
        typeof error === "object" &&
        error !== null &&
        (("message" in error &&
          typeof (error as { message?: unknown }).message === "string" &&
          (error as { message: string }).message === "Network Error") ||
          ("code" in error &&
            typeof (error as { code?: unknown }).code === "string" &&
            (error as { code: string }).code === "ERR_NETWORK"));
      if (isNetworkError || !window.navigator.onLine) {
        message =
          "No internet connection. Please check your network and try again.";
      }
      toast.error(message);
      console.error("Failed to update category:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCategory = (category: Category) => {
    setCategoryToDelete(category);
    setDeleteDialogOpen(true);
  };

  const confirmDeleteCategory = async () => {
    if (!categoryToDelete || !categoryToDelete._id) return;
    setIsLoading(true);
    setDeleteDialogOpen(false); // Close dialog immediately after clicking Delete
    try {
      await deleteCategory(categoryToDelete._id);
      setCategoryToDelete(null);
      await fetchCategories();
    } catch (error: unknown) {
      let message = "Failed to delete category. Please check the server.";
      const isNetworkError =
        typeof error === "object" &&
        error !== null &&
        (("message" in error &&
          typeof (error as { message?: unknown }).message === "string" &&
          (error as { message: string }).message === "Network Error") ||
          ("code" in error &&
            typeof (error as { code?: unknown }).code === "string" &&
            (error as { code: string }).code === "ERR_NETWORK"));
      if (isNetworkError || !window.navigator.onLine) {
        message =
          "No internet connection. Please check your network and try again.";
      }
      toast.error(message);
      console.error("Failed to delete category:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCategories = categories.filter(
    (cat) => cat.type === selectedType
  );

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Category Management</h2>

      <div className="flex items-center justify-between">
        <Tabs
          defaultValue={selectedType}
          onValueChange={(val) => setSelectedType(val as CategoryType)}
        >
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
              <DialogTitle>
                {editingCategory ? "Edit Category" : "Create Category"}
              </DialogTitle>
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
              <Button
                onClick={
                  editingCategory ? handleUpdateCategory : handleCreateCategory
                }
              >
                {editingCategory ? "Update" : "Create"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4">
        {fetchError ? (
          <div className="flex flex-col items-center justify-center min-h-[200px]">
            <div className="text-xl font-bold text-red-600 mb-2">
              {fetchError}
            </div>
            <Button onClick={fetchCategories} variant="destructive">
              Retry
            </Button>
          </div>
        ) : isLoading ? (
          <LoadingSpinner />
        ) : filteredCategories.length === 0 ? (
          <p className="text-center text-muted-foreground py-4">
            No categories found
          </p>
        ) : (
          filteredCategories.map((category) => (
            <div
              key={category._id}
              className="flex items-center justify-between p-4 border rounded-lg"
            >
              <div>
                <p className="font-medium">{category.name}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {category.type}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEditCategory(category)}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteCategory(category)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Are you sure you want to delete this category?
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDeleteCategory}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
