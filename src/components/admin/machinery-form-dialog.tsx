"use client";

import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  CreateMachineryItem,
  Condition,
  AvailabilityType,
  Status,
} from "@/types/machinery.type";
import { machineryValidationSchema } from "@/lib/validation/machinery-validation";
import FormInput from "@/components/shared/form-input";

interface MachineryFormDialogProps {
  onSave: (data: CreateMachineryItem) => void;
  initialData?: CreateMachineryItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MachineryFormDialog({
  onSave,
  initialData,
  open,
  onOpenChange,
}: MachineryFormDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<CreateMachineryItem>({
    resolver: yupResolver(machineryValidationSchema),
    defaultValues: {
      name: "",
      brand: "",
      model: "",
      price: 0,
      quantity: 1,
      condition: Condition.New,
      videoUrl: undefined,
      imageUrls: [""],
      description: undefined,
      availabilityType: AvailabilityType.Buy,
      status: Status.Buy,
      location: "",
      category: "",
      subCategory: "",
      batch: {
        isBatched: false,
        serialNumber: undefined,
      },
      manufacturer: {
        name: "",
        company: "",
        year: "",
      },
      specification: {
        fullType: undefined,
        enginePower: undefined,
        engineType: undefined,
      },
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "imageUrls",
  });

  const isBatched = watch("batch.isBatched");

  useEffect(() => {
    if (initialData) {
      reset({
        ...initialData,
        imageUrls: initialData.imageUrls.length ? initialData.imageUrls : [""],
      });
    } else {
      reset();
    }
  }, [initialData, reset]);

  const onSubmit = (data: CreateMachineryItem) => {
    onSave({
      ...data,
      imageUrls: data.imageUrls.filter((url) => url.trim() !== ""),
    });
    onOpenChange(false);
    if (!initialData) reset();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit" : "Add New"} Machinery
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <FormInput
              placeholder="Enter name"
              label="Name"
              {...register("name")}
              error={errors.name?.message}
            />
            <FormInput
              placeholder="Enter brand"
              label="Brand"
              {...register("brand")}
              error={errors.brand?.message}
            />
            <FormInput
              placeholder="Enter model"
              label="Model"
              {...register("model")}
              error={errors.model?.message}
            />
          </div>

          {/* Pricing and Condition */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <FormInput
              placeholder="Enter price"
              label="Price"
              type="number"
              step="0.01"
              {...register("price")}
              error={errors.price?.message}
            />
            <FormInput
              placeholder="Enter quantity"
              label="Quantity"
              type="number"
              {...register("quantity")}
              error={errors.quantity?.message}
            />
            <div>
              <Label>Condition</Label>
              <Select
                {...register("condition")}
                defaultValue={initialData?.condition || Condition.New}
                onValueChange={(value) =>
                  (control._formValues.condition = value as Condition)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(Condition).map((condition) => (
                    <SelectItem key={condition} value={condition}>
                      {condition}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.condition && (
                <span className="text-sm text-red-500">
                  {errors.condition.message}
                </span>
              )}
            </div>
          </div>

          {/* Status and Availability */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <Label>Status</Label>
              <Select
                {...register("status")}
                defaultValue={initialData?.status || Status.Buy}
                onValueChange={(value) =>
                  (control._formValues.status = value as Status)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(Status).map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.status && (
                <span className="text-sm text-red-500">
                  {errors.status.message}
                </span>
              )}
            </div>
            <div>
              <Label>Availability</Label>
              <Select
                {...register("availabilityType")}
                defaultValue={
                  initialData?.availabilityType || AvailabilityType.Buy
                }
                onValueChange={(value) =>
                  (control._formValues.availabilityType =
                    value as AvailabilityType)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select availability" />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(AvailabilityType).map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.availabilityType && (
                <span className="text-sm text-red-500">
                  {errors.availabilityType.message}
                </span>
              )}
            </div>
            <FormInput
              placeholder="Enter location"
              label="Location"
              {...register("location")}
              error={errors.location?.message}
            />
          </div>

          {/* Batch Info */}
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              placeholder="Enter serial number"
              label="Serial Number"
              disabled={!isBatched}
              {...register("batch.serialNumber")}
              error={errors.batch?.serialNumber?.message}
            />
            <div>
              <Label>Is Batched</Label>
              <input
                type="checkbox"
                {...register("batch.isBatched")}
                className="mt-2"
              />
            </div>
          </div>

          {/* Manufacturer */}
          <div className="grid grid-cols-3 gap-4">
            <FormInput
              placeholder="Enter manufacturer name"
              label="Manufacturer Name"
              {...register("manufacturer.name")}
              error={errors.manufacturer?.name?.message}
            />
            <FormInput
              placeholder="Enter company"
              label="Company"
              {...register("manufacturer.company")}
              error={errors.manufacturer?.company?.message}
            />
            <FormInput
              placeholder="Enter year (YYYY)"
              label="Year"
              {...register("manufacturer.year")}
              error={errors.manufacturer?.year?.message}
            />
          </div>

          {/* Specification */}
          <div className="grid grid-cols-3 gap-4">
            <FormInput
              placeholder="Enter full type"
              label="Full Type (Optional)"
              {...register("specification.fullType")}
              error={errors.specification?.fullType?.message}
            />
            <FormInput
              placeholder="Enter engine power"
              label="Engine Power (Optional)"
              {...register("specification.enginePower")}
              error={errors.specification?.enginePower?.message}
            />
            <FormInput
              placeholder="Enter engine type"
              label="Engine Type (Optional)"
              {...register("specification.engineType")}
              error={errors.specification?.engineType?.message}
            />
          </div>
          {errors.specification && errors.specification.message && (
            <span className="text-sm text-red-500">
              {errors.specification.message}
            </span>
          )}

          {/* Category */}
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              placeholder="Enter category"
              label="Category"
              {...register("category")}
              error={errors.category?.message}
            />
            <FormInput
              placeholder="Enter sub-category"
              label="Sub Category"
              {...register("subCategory")}
              error={errors.subCategory?.message}
            />
          </div>

          {/* Media */}
          <div className="space-y-4">
            <FormInput
              placeholder="Enter video URL"
              label="Video URL (Optional)"
              {...register("videoUrl")}
              error={errors.videoUrl?.message}
            />
            <div>
              <Label>Image URLs (At least one required)</Label>
              {fields.map((field, index) => (
                <div key={field.id} className="flex gap-2 mt-2">
                  <Input
                    placeholder="Enter image URL"
                    {...register(`imageUrls.${index}`)}
                    className="flex-grow"
                  />
                  {fields.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={() => remove(index)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              ))}
              {errors.imageUrls && (
                <span className="text-sm text-red-500">
                  {errors.imageUrls.message ||
                  errors.imageUrls.some((err) => err?.message)
                    ? "Each image must be a valid URL"
                    : null}
                </span>
              )}
              <Button
                type="button"
                variant="outline"
                className="mt-2"
                onClick={() => append("")}
              >
                Add Image URL
              </Button>
            </div>
          </div>

          {/* Description */}
          <div>
            <Label>Description (Optional)</Label>
            <Textarea
              {...register("description")}
              placeholder="Enter detailed description"
            />
            {errors.description && (
              <span className="text-sm text-red-500">
                {errors.description.message}
              </span>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                reset();
                onOpenChange(false);
              }}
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
