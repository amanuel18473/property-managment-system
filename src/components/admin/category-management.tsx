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
  createSubCategory,
  updateSubCategory,
  deleteSubCategory,
} from "@/services/category.service";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoryManagementSkeleton } from "../skeletons/category-management-skeleton";
import { toast } from "sonner";
import { Card } from "../ui/card";

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedType, setSelectedType] = useState<CategoryType>("Property");
  const [categoryName, setCategoryName] = useState("");
  const [subCategories, setSubCategories] = useState<string[]>([]);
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
      // If the API returns { data: [...] }, use data.data; if it returns an array, use data
      const categoriesArray = Array.isArray(data)
        ? data
        : data && Array.isArray(data.data)
        ? data.data
        : [];
      // Debug log: see what the backend returns
      console.log("Fetched categories raw:", categoriesArray);
      // Normalize type to ensure filtering works (capitalize first letter)
      const normalized = categoriesArray.map((cat) => ({
        ...cat,
        type:
          typeof cat.type === "string"
            ? cat.type.charAt(0).toUpperCase() + cat.type.slice(1).toLowerCase()
            : cat.type,
      }));
      setCategories(normalized);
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
    setSubCategories([]);
    setEditingCategory(null);
    setIsDialogOpen(false);
  };

  // Subcategory handlers for Machinery
  const handleAddSubCategory = () => {
    setSubCategories((prev) => [...prev, ""]);
  };

  const handleSubCategoryChange = (index: number, value: string) => {
    setSubCategories((prev) =>
      prev.map((sub, i) => (i === index ? value : sub))
    );
  };

  const handleRemoveSubCategory = (index: number) => {
    setSubCategories((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCreateCategory = async () => {
    if (selectedType === "Machinery" && subCategories.length === 0) {
      toast.error("At least one subcategory is required for Machinery.");
      return;
    }
    setIsDialogOpen(false); // Close dialog immediately after validation
    setIsLoading(true);
    try {
      const created = await createCategory(
        categoryName,
        selectedType,
        subCategories
      );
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
    // For Machinery, just list subcategories, not editable
    const subCats =
      (
        category as unknown as {
          subcategories?: string[];
          subCategories?: { name: string }[];
        }
      ).subcategories ||
      (
        (category as unknown as { subCategories?: { name: string }[] })
          .subCategories || []
      ).map((sc) => sc.name);
    setSubCategories(subCats);
    setIsDialogOpen(true);
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory || !editingCategory._id) return;
    setIsLoading(true);
    try {
      await updateCategory(
        editingCategory._id,
        categoryName,
        selectedType,
        subCategories
      );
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
    // Check for subcategories before deleting
    const subCategoriesRaw = (categoryToDelete as Record<string, unknown>)[
      "subCategories"
    ];
    const subcategoriesRaw = (categoryToDelete as Record<string, unknown>)[
      "subcategories"
    ];
    const hasSubCats =
      (Array.isArray(subCategoriesRaw) && subCategoriesRaw.length > 0) ||
      (Array.isArray(subcategoriesRaw) && subcategoriesRaw.length > 0);
    if (hasSubCats) {
      toast.error(
        "Cannot delete category with subcategories. Please delete all subcategories first."
      );
      setDeleteDialogOpen(false);
      return;
    }
    setIsLoading(true);
    setDeleteDialogOpen(false);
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
  console.log("Filtered categories for type", selectedType, filteredCategories);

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
              {selectedType === "Machinery" && (
                <div className="grid gap-2">
                  <Label>Sub Categories</Label>
                  {editingCategory ? (
                    // Show as list, not editable
                    <ul className="pl-4 list-disc">
                      {subCategories.map((sub, idx) => (
                        <li key={idx}>{sub}</li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      {subCategories.map((sub, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <Input
                            value={sub}
                            onChange={(e) =>
                              handleSubCategoryChange(idx, e.target.value)
                            }
                            placeholder={`Sub Category ${idx + 1}`}
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => handleRemoveSubCategory(idx)}
                          >
                            -
                          </Button>
                        </div>
                      ))}
                      <Button type="button" onClick={handleAddSubCategory}>
                        + Add New Sub Category
                      </Button>
                    </>
                  )}
                </div>
              )}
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
          <CategoryManagementSkeleton />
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
              <div className="pr-10">
                <p className="font-medium">{category.name}</p>
                <p className="text-sm text-muted-foreground capitalize">
                  {category.type}
                </p>
              </div>
              {/* Subcategories center display for Machinery with edit/delete icons */}

              {category.type === "Machinery" && (
                <Card className="flex-1 flex items-center justify-center p-4 rounded-lg">
                  <div className="flex-1 flex flex-col items-center">
                    {(() => {
                      // Type for subcategory
                      type SubCategory = { name: string; _id?: string };
                      // Type guard for subCategories array
                      function isSubCategoryArray(
                        arr: unknown
                      ): arr is SubCategory[] {
                        return (
                          Array.isArray(arr) &&
                          arr.every(
                            (item) =>
                              typeof item === "object" &&
                              item !== null &&
                              "name" in item
                          )
                        );
                      }
                      // Type guard for string[]
                      function isStringArray(arr: unknown): arr is string[] {
                        return (
                          Array.isArray(arr) &&
                          arr.every((item) => typeof item === "string")
                        );
                      }
                      let subcats: SubCategory[] = [];
                      const subCategoriesRaw = (
                        category as Record<string, unknown>
                      )["subCategories"];
                      const subcategoriesRaw = (
                        category as Record<string, unknown>
                      )["subcategories"];
                      if (isSubCategoryArray(subCategoriesRaw)) {
                        subcats = subCategoriesRaw;
                      } else if (isStringArray(subcategoriesRaw)) {
                        subcats = (subcategoriesRaw as string[]).map(
                          (name: string) => ({ name })
                        );
                      }
                      return subcats.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                          No subcategories
                        </p>
                      ) : (
                        <ul className="flex flex-wrap gap-2 justify-center">
                          {subcats.map((sub, idx) => (
                            <li
                              key={sub._id || idx}
                              className="flex items-center rounded px-2 py-1"
                            >
                              <span className="mr-1">{sub.name}</span>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-5 w-5 p-0 text-blue-600"
                                title="Edit Subcategory"
                                onClick={async () => {
                                  const newName = prompt(
                                    "Edit subcategory name",
                                    sub.name
                                  );
                                  if (newName && newName !== sub.name) {
                                    if (sub._id) {
                                      await updateSubCategory(sub._id, newName);
                                    } else {
                                      // fallback: update whole category
                                      const updated = subcats.map((s, i) =>
                                        i === idx ? { ...s, name: newName } : s
                                      );
                                      await updateCategory(
                                        category._id!,
                                        category.name,
                                        category.type,
                                        updated.map((s) => s.name)
                                      );
                                    }
                                    fetchCategories();
                                  }
                                }}
                              >
                                <Pencil className="h-3 w-3" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-5 w-5 p-0 text-red-600"
                                title="Delete Subcategory"
                                onClick={async () => {
                                  if (sub._id) {
                                    if (
                                      window.confirm(
                                        "Are you sure you want to delete this subcategory?"
                                      )
                                    ) {
                                      await deleteSubCategory(sub._id);
                                      fetchCategories();
                                    }
                                  } else {
                                    // fallback: update whole category
                                    if (
                                      window.confirm(
                                        "Are you sure you want to delete this subcategory?"
                                      )
                                    ) {
                                      const updated = subcats.filter(
                                        (_, i) => i !== idx
                                      );
                                      await updateCategory(
                                        category._id!,
                                        category.name,
                                        category.type,
                                        updated.map((s) => s.name)
                                      );
                                      fetchCategories();
                                    }
                                  }
                                }}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </li>
                          ))}
                          {/* Add new subcategory button */}
                          <li>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-green-700 border-green-400"
                              onClick={async () => {
                                const newName = prompt("New subcategory name");
                                if (newName && newName.trim()) {
                                  await createSubCategory(
                                    newName.trim(),
                                    category._id!
                                  );
                                  fetchCategories();
                                }
                              }}
                            >
                              +
                            </Button>
                          </li>
                        </ul>
                      );
                    })()}
                  </div>
                </Card>
              )}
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
