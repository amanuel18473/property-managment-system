'use client';

import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Pencil, Trash2, Filter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Category {
  id: string;
  name: string;
  type: "property" | "machinery";
}

export function CategoryManagement() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState({
    name: "",
    type: "",
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [filterType, setFilterType] = useState<"all" | "property" | "machinery">("all");

  const handleCreateCategory = async () => {
    if (newCategory.name && newCategory.type) {
      try {
        const response = await axios.post("http://13.48.191.47/api/v1/categoris", {
          name: newCategory.name,
        });
  
        const createdCategory: Category = {
          id: response.data.id ?? Math.random().toString(36).substr(2, 9),
          name: response.data.name,
          type: newCategory.type as "property" | "machinery",
        };
  
        setCategories((prev) => [...prev, createdCategory]);
        setNewCategory({ name: "", type: "" });
        setIsDialogOpen(false);
      } catch (error) {
        console.error("Failed to create category:", error);
        alert("Failed to create category. Please check the server.");
      }
    }
  };

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setNewCategory({ name: category.name, type: category.type });
    setIsDialogOpen(true);
  };

  const handleUpdateCategory = () => {
    if (editingCategory && newCategory.name && newCategory.type) {
      setCategories((prevCategories) =>
        prevCategories.map((cat) =>
          cat.id === editingCategory.id
            ? {
                ...cat,
                name: newCategory.name,
                type: newCategory.type as "property" | "machinery",
              }
            : cat
        )
      );
      setEditingCategory(null);
      setNewCategory({ name: "", type: "" });
      setIsDialogOpen(false);
    }
  };

  const handleDeleteCategory = (categoryId: string) => {
    setCategories((prevCategories) =>
      prevCategories.filter((cat) => cat.id !== categoryId)
    );
  };

  const filteredCategories = categories.filter(
    (category) => filterType === "all" || category.type === filterType
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-medium">Categories</h3>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                {filterType === "all"
                  ? "All Categories"
                  : filterType === "property"
                  ? "Property Categories"
                  : "Machinery Categories"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setFilterType("all")}>
                All Categories
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("property")}>
                Property Categories
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilterType("machinery")}>
                Machinery Categories
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingCategory ? "Edit Category" : "Create New Category"}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="type">Category Type</Label>
                <Select
                  value={newCategory.type}
                  onValueChange={(value) =>
                    setNewCategory({ ...newCategory, type: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="property">Property</SelectItem>
                    <SelectItem value="machinery">Machinery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">Category Name</Label>
                <Input
                  id="name"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory({ ...newCategory, name: e.target.value })
                  }
                  placeholder="Enter category name"
                />
              </div>
              <Button
                onClick={editingCategory ? handleUpdateCategory : handleCreateCategory}
              >
                {editingCategory ? "Update Category" : "Create Category"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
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
                onClick={() => handleDeleteCategory(category.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
        {filteredCategories.length === 0 && (
          <p className="text-center text-muted-foreground py-4">
            No categories found
          </p>
        )}
      </div>
    </div>
  );
} 