"use client";

import { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Property } from "@/types/property.type";
import { useCategories } from "@/hooks/properties/useCategories";
import FormInput from "@/components/shared/form-input";
import { propertySchema } from "@/lib/validation/property-validation";

interface PropertyFormProps {
  onSave: (data: Partial<Property>) => void;
  initialData?: Property | null;
  onCancel?: () => void;
}

const DEFAULT_VALUES: any = {
  name: "",
  status: "Buy",
  category: { id: "" },
  price: undefined,
  address: { street: "", city: "", country: "" },
  description: "",
  area: "",
  agency: "",
  rooms: { bedRooms: "", bathRooms: "" },
  // additionalFeatures: "",
  location: "",
  images: "",
  furnished: "",
  floor: "",
  duration: { startDate: "", endDate: "" },
  videoURL: "",
};

export function PropertyForm({ onSave, initialData, onCancel }: PropertyFormProps) {
  const { data: categories = [] } = useCategories();

  const defaultValues = useMemo(() => initialData ?? DEFAULT_VALUES, [initialData]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(propertySchema),
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = (data: any) => {
    console.log("Form submitted!", data);

    const parsed: Record<string, any> = {
      name: data.name,
      status: data.status,
      category: { id: data.category?.id },
      rooms: {
        bedRooms: data.rooms?.bedRooms || 0,
        bathRooms: data.rooms?.bathRooms || 0,
      },
      address: {
        street: data.address?.street || "",
        city: data.address?.city || "",
        country: data.address?.country || "",
      },
    };

    const optionalFields = [
      "price", "description", "area", "agency", "furnished",
      "floor", "duration", "videoURL", "location"
    ];

    optionalFields.forEach((key) => {
      if (data[key] !== undefined && data[key] !== "" && data[key] !== null) {
        parsed[key] = data[key];
      }
    });

    parsed.images = typeof data.images === "string"
      ? data.images.split(",").map((s: string) => s.trim()).filter(Boolean)
      : data.images || [];

    // parsed.features = typeof data.additionalFeatures === "string"
    //   ? data.additionalFeatures.split(",").map((s: string) => s.trim()).filter(Boolean)
    //   : data.additionalFeatures || [];

    onSave(parsed);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="Name"
          {...register("name")}
          error={String(errors.name?.message || "")}
          placeholder="Enter property name"
        />
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Controller
            control={control}
            name="status"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Buy">Buy</SelectItem>
                  <SelectItem value="Rent">Rent</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          {errors.status && (
            <span className="text-sm text-red-500">{String(errors.status.message || "")}</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Controller
            control={control}
            name="category.id"
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories
                    .filter((cat) => cat.type === "Property")
                    .map((cat) => (
                      <SelectItem key={cat._id || cat.id} value={cat._id || cat.id}>
                        {cat.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.category && (
            <span className="text-sm text-red-500">
              {String((errors.category as any)?.id?.message || "")}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <FormInput label="Price" {...register("price")} error={errors.price?.message} placeholder="Enter price" type="number" />
        <FormInput label="Street" {...register("address.street")} error={errors.address?.street?.message} placeholder="Enter street" />
        <FormInput label="City" {...register("address.city")} error={errors.address?.city?.message} placeholder="Enter city" />
        <FormInput label="Country" {...register("address.country")} error={errors.address?.country?.message} placeholder="Enter country" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" {...register("description")} placeholder="Enter description" />
        {errors.description?.message && <span className="text-sm text-red-500">{errors.description.message}</span>}
      </div>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit">Save Property</Button>
      </div>
    </form>
  );
}
