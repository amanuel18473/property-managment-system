"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MachineryItem } from "@/types/machinery.interface";
import { machineryValidationSchema } from "@/lib/validation/machinery-validation";
import FormInput from "@/components/shared/form-input";
import { Textarea } from "../ui/textarea";

export function MachineryFormDialog({
  onSave,
  initialData,
  open,
  onOpenChange,
}: {
  onSave: (data: Partial<MachineryItem>) => void;
  initialData?: MachineryItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<MachineryItem>({
    resolver: yupResolver(machineryValidationSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "construction",
      brand: "",
      model: "",
      status: "for_sale",
      year: new Date().getFullYear(),
      price: 0,
      rentPrice: 0,
      locatedAt: "",
      agent: {
        name: "",
        phone: "",
        email: "",
        company: "",
      },
    },
  });

  useEffect(() => {
    if (initialData) {
      const formFields = [
        "title",
        "description",
        "category",
        "brand",
        "model",
        "status",
        "year",
        "price",
        "rentPrice",
        "locatedAt",
        "agent",
      ] as const;

      formFields.forEach((key) => {
        if (key in initialData) {
          setValue(key, initialData[key]);
        }
      });
    }
  }, [initialData, setValue]);

  const onSubmit = (data: MachineryItem) => {
    onSave(data);
    onOpenChange(false);
    if (!initialData) {
      reset();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit" : "Add New"} Machinery
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Title"
              type="text"
              placeholder="Enter machinery title"
              {...register("title")}
              error={errors.title?.message}
            />

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                onValueChange={(value) => setValue("category", value)}
                defaultValue="construction"
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="construction">Construction</SelectItem>
                  <SelectItem value="agriculture">Agriculture</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && (
                <span className="text-sm text-red-500">
                  {errors.category.message}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Enter description"
            />
            {errors.description?.message && (
              <span className="text-sm text-red-500">
                {errors.description.message}
              </span>
            )}
          </div>

          <FormInput
            label="Brand"
            placeholder="Enter brand"
            type="text"
            {...register("brand")}
            error={errors.brand?.message}
          />

          <div className="grid grid-cols-3 gap-4">
            <FormInput
              label="Brand"
              placeholder="Enter brand"
              type="text"
              {...register("brand")}
              error={errors.brand?.message}
            />

            <FormInput
              label="Model"
              placeholder="Enter model"
              type="text"
              {...register("model")}
              error={errors.year?.message}
            />

            <FormInput
              label="Year"
              placeholder="Enter Year"
              type="number"
              {...register("year")}
              error={errors.year?.message}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <FormInput
              label="Sale Price"
              placeholder="Enter price"
              type="number"
              {...register("price")}
              error={errors.price?.message}
            />

            <FormInput
              label="Rent Price"
              placeholder="Enter rent price"
              type="number"
              {...register("rentPrice")}
              error={errors.rentPrice?.message}
            />

            <FormInput
              label="Location"
              placeholder="Enter location"
              type="text"
              {...register("locatedAt")}
              error={errors.locatedAt?.message}
            />
          </div>

          <div className="space-y-4">
            <h3 className="font-medium">Agent Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Agent Name"
                placeholder="Enter agent name"
                type="text"
                {...register("agent.name")}
                error={errors.agent?.name?.message}
              />

              <FormInput
                label="Agent Phone"
                placeholder="Enter agent phone"
                type="text"
                {...register("agent.phone")}
                error={errors.agent?.phone?.message}
              />

              <FormInput
                label="Agent Email"
                placeholder="Enter agent email"
                type="email"
                {...register("agent.email")}
                error={errors.agent?.email?.message}
              />

              <FormInput
                label="Agent Company"
                placeholder="Enter agent company"
                type="text"
                {...register("agent.company")}
                error={errors.agent?.company?.message}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? "Update" : "Add"} Machinery
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
