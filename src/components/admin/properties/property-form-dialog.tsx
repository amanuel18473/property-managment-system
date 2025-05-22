"use client";

import { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCategories } from "@/hooks/properties/useCategories";
import FormInput from "@/components/shared/form-input";
import { useCreateProperty } from "@/hooks/properties/useProperties";
import { toast } from "sonner";

import { propertySchema } from "@/lib/validation/property-validation";

const DEFAULT_VALUES = {
  name: "",
  status: "sell",
  category: "",
  price: undefined,
  address: { street: "", city: "", country: "" },
  description: "",
  area: "",
  agency: "",
  rooms: { bedRooms: "", bathRooms: "" },
  location: "",
  images: "",
  floor: "",
  videoURL: "",
  furnished: "",
  features: "",
};

function getErrorMessage(error: unknown): string | undefined {
  if (!error) return undefined;
  if (typeof error === "string") return error;
  if (typeof (error as any).message === "string") return (error as any).message;
  return undefined;
}

export function PropertyFormDialog({
  initialData,
  open,
  onOpenChange,
}: PropertyDialogProps) {
  const { data: categories = [] } = useCategories();
  const { mutateAsync: createProperty } = useCreateProperty();

  const defaultValues = useMemo(() => {
    if (initialData) {
      return {
        ...initialData,
        images: initialData.images?.join(", ") || "",
        features: initialData.features?.join(", ") || "",
      };
    }
    return DEFAULT_VALUES;
  }, [initialData]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<z.infer<typeof propertySchema>>({
    resolver: zodResolver(propertySchema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = async (data: z.infer<typeof propertySchema>) => {
    console.log("Form data:", data);
    try {
      const payload = {
        ...data,
        images:
          typeof data.images === "string"
            ? data.images
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            : [],
        features:
          typeof data.features === "string"
            ? data.features
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean)
            : [],
      };
      const res = await createProperty(payload);
      onOpenChange(false);
      toast.success("Property created successfully");
      console.log("Property created:", res);
    } catch (error) {
      console.error("Error creating property:", error);
      toast.error(
        error?.message ||
          error?.response?.message ||
          error?.response?.data?.message ||
          "An error occurred"
      );
      console.log("Error details:", error);
    }
  };
  console.log("PropertyFormDialog ~ initialData:", initialData);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit" : "Add New"} Property</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Edit the details of the selected property."
              : "Fill in the details to add a new property."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label="Name"
            {...register("name")}
            error={getErrorMessage(errors.name)}
            placeholder="Enter property name"
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status</Label>
              <Controller
                control={control}
                name="status"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sell">Buy</SelectItem>
                      <SelectItem value="rent">Rent</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <span className="text-sm text-red-500">
                  {errors.status.message}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories
                        .filter((cat) => cat.type === "Property")
                        .map((cat) => (
                          <SelectItem
                            key={cat._id || cat.id}
                            value={cat._id || cat.id}
                          >
                            {cat.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category && (
                <span className="text-sm text-red-500">
                  {errors.category.message}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Price"
              type="number"
              {...register("price")}
              error={getErrorMessage(errors.price)}
              placeholder="Enter price"
            />
            <FormInput
              label="Area"
              {...register("area")}
              error={getErrorMessage(errors.area)}
              placeholder="Enter area"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Street"
              {...register("address.street")}
              error={getErrorMessage(errors.address?.street)}
              placeholder="Enter street"
            />
            <FormInput
              label="City"
              {...register("address.city")}
              error={getErrorMessage(errors.address?.city)}
              placeholder="Enter city"
            />
            <FormInput
              label="Country"
              {...register("address.country")}
              error={getErrorMessage(errors.address?.country)}
              placeholder="Enter country"
            />
            <FormInput
              label="Floor"
              type="number"
              {...register("floor")}
              error={getErrorMessage(errors.floor)}
              placeholder="Enter floor"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Bedrooms"
              type="number"
              {...register("rooms.bedRooms")}
              error={getErrorMessage(errors.rooms?.bedRooms)}
              placeholder="Enter bedrooms"
            />
            <FormInput
              label="Bathrooms"
              type="number"
              {...register("rooms.bathRooms")}
              error={getErrorMessage(errors.rooms?.bathRooms)}
              placeholder="Enter bathrooms"
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              {...register("description")}
              placeholder="Enter description"
              className="min-h-[100px]"
            />
            {errors.description && (
              <span className="text-sm text-red-500">
                {errors.description.message}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Furnished"
              {...register("furnished")}
              error={getErrorMessage(errors.furnished)}
              placeholder="Enter furnished status"
            />
            <FormInput
              label="Location (URL)"
              {...register("location")}
              error={getErrorMessage(errors.location)}
              placeholder="Enter location URL"
            />
            <FormInput
              label="Video Tour (URL)"
              {...register("videoURL")}
              error={getErrorMessage(errors.videoURL)}
              placeholder="Enter video URL"
            />
            <FormInput
              label="Agency"
              {...register("agency")}
              error={getErrorMessage(errors.agency)}
              placeholder="Enter agency ID"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Images (comma separated)"
              {...register("images")}
              error={getErrorMessage(errors.images)}
              placeholder="image1.jpg, image2.jpg"
            />
            <FormInput
              label="Features (comma separated)"
              {...register("features")}
              error={getErrorMessage(errors.features)}
              placeholder="Feature 1, Feature 2"
            />
          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit">
              {initialData ? "Update Property" : "Create Property"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
