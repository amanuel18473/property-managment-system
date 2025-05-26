"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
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
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { Upload, X } from "lucide-react";
import { useCategories } from "@/hooks/properties/useCategories";
import FormInput from "@/components/shared/form-input";
import { toast } from "sonner";
import { Property } from "@/types/property.type";
import {
  PropertyFormData,
  propertySchema,
  transformInitialData,
  PropertyStatus,
  PropertyFurnished,
} from "@/lib/validation/property-validation";
import { isAxiosError } from "axios";
import {
  useCreateProperty,
  useUpdateProperty,
} from "@/hooks/properties/useProperties";

interface PropertyFormDialogProps {
  initialData?: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const defaultPropertyData: PropertyFormData = {
  name: "",
  status: PropertyStatus.Sell,
  furnishType: PropertyFurnished.Unfurnished,
  price: 0,
  floor: 0,
  rooms: { bedRooms: 0, bathRooms: 0 },
  squareArea: "",
  category: "",
  agentId: "",
  description: "",
  address: { street: "", city: "", country: "" },
  mapUrl:"",
  videoUrl: "",
  imageUrls: [],
  images: [],
  features: [],
};

export function PropertyFormDialog({
  initialData,
  open,
  onOpenChange,
  onSuccess,
}: PropertyFormDialogProps) {
  const { mutateAsync: createProperty, isPending: isCreatingProperty } =
    useCreateProperty();

  const { mutateAsync: updateProperty, isPending: isUpdatingProperty } =
    useUpdateProperty();

  const { data: categories = [] } = useCategories();

  const [imageState, setImageState] = useState<{
    newFiles: File[];
    newPreviewUrls: string[];
    existingUrls: string[];
  }>({
    newFiles: [],
    newPreviewUrls: [],
    existingUrls: [],
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: initialData
      ? transformInitialData(initialData)
      : defaultPropertyData,
  });

  useEffect(() => {
    if (initialData) {
      const transformedData = transformInitialData(initialData);
      reset(transformedData);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: transformedData.imageUrls || [],
      });
    } else {
      reset(defaultPropertyData);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: [],
      });
    }
  }, [initialData, reset]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const newFiles = Array.from(e.target.files);
    const newPreviewUrls = newFiles.map((file) => URL.createObjectURL(file));

    setImageState((prev) => ({
      ...prev,
      newFiles: [...prev.newFiles, ...newFiles],
      newPreviewUrls: [...prev.newPreviewUrls, ...newPreviewUrls],
    }));
  };

  const removeNewImage = (index: number) => {
    setImageState((prev) => {
      URL.revokeObjectURL(prev.newPreviewUrls[index]);
      return {
        ...prev,
        newFiles: prev.newFiles.filter((_, i) => i !== index),
        newPreviewUrls: prev.newPreviewUrls.filter((_, i) => i !== index),
      };
    });
  };

  const removeExistingImage = (index: number) => {
    setImageState((prev) => ({
      ...prev,
      existingUrls: prev.existingUrls.filter((_, i) => i !== index),
    }));
  };

  const onSubmit = async (data: PropertyFormData) => {
    try {
      if (initialData) {
        const res = await updateProperty({
          id: initialData.id,
          data: {
            ...data,
            imageUrls: imageState.existingUrls,
            images: imageState.newFiles,
          },
        });
        console.log("res", res);
        toast.success("Property updated successfully");
      } else {
        console.log("form data befor sent", {
          ...data,
          images: imageState.newFiles,
        });
        const finalData = {
          ...data,
          images: imageState.newFiles,
        };
        const res = await createProperty(finalData);
        toast.success(res.message || "Machinery created successfully");
        return;
      }

      onOpenChange(false);
      if (onSuccess) onSuccess();
      imageState.newPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: [],
      });
    } catch (error: unknown) {
      console.error("Error submitting form:", error);

      if (isAxiosError(error)) {
        if (error.response?.data?.message)
          toast.error(error.response.data.message);
        if (error.response) {
          toast.error(
            error.response.data?.message || "Server error. Please try again."
          );
        } else if (error.request) {
          toast.error("No response from server. Please check your connection.");
        } else {
          toast.error(`Request setup failed: ${error.message}`);
        }
      } else if (error instanceof Error) {
        toast.error(`Unexpected error: ${error.message}`);
      } else {
        toast.error("An unknown error occurred.");
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader className="py-2">
          <DialogTitle>{initialData ? "Edit" : "Add New"} Property</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Edit the details of the selected property."
              : "Fill in the details to add a new property."}
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="space-y-6 text-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-start">
            <FormInput
              label="Name"
              {...register("name")}
              error={errors.name?.message}
              placeholder="Enter property name"
            />

            <div className="space-y-1">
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
                      {Object.values(PropertyStatus).map((status) => (
                        <SelectItem key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </SelectItem>
                      ))}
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

            <div className="space-y-1">
              <Label>Furnished</Label>
              <Controller
                control={control}
                name="furnishType"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select furnishType status" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(PropertyFurnished).map((furnished) => (
                        <SelectItem key={furnished} value={furnished}>
                          {furnished
                            .split("-")
                            .map(
                              (word) =>
                                word.charAt(0).toUpperCase() + word.slice(1)
                            )
                            .join(" ")}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.furnishType && (
                <span className="text-sm text-red-500">
                  {errors.furnishType.message}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <FormInput
              label="Price"
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              error={errors.price?.message}
              placeholder="Enter price"
            />
            <FormInput
              label="Area"
              {...register("squareArea")}
              error={errors.squareArea?.message}
              placeholder="Enter area"
            />
            <FormInput
              label="Floor"
              type="number"
              {...register("floor", { valueAsNumber: true })}
              error={errors.floor?.message}
              placeholder="Enter floor"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Bedrooms"
              type="number"
              {...register("rooms.bedRooms", { valueAsNumber: true })}
              error={errors.rooms?.bedRooms?.message}
              placeholder="Enter number of bedrooms"
            />
            <FormInput
              label="Bathrooms"
              type="number"
              {...register("rooms.bathRooms", { valueAsNumber: true })}
              error={errors.rooms?.bathRooms?.message}
              placeholder="Enter number of bathrooms"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Street"
              {...register("address.street")}
              error={errors.address?.street?.message}
              placeholder="Enter street"
            />
            <FormInput
              label="City"
              {...register("address.city")}
              error={errors.address?.city?.message}
              placeholder="Enter city"
            />
            <FormInput
              label="Country"
              {...register("address.country")}
              error={errors.address?.country?.message}
              placeholder="Enter country"
            />
          </div>

          <div className="space-y-1">
            <Label>Category</Label>
            <Controller
              control={control}
              name="category"
              render={({ field }) => {
                // Normalize type for robust filtering (capitalize first letter)
                const normalizedCategories = (categories as Array<{
                  id?: string;
                  _id?: string;
                  name: string;
                  type?: string;
                }>)
                  .map((cat) => ({
                    ...cat,
                    type:
                      typeof cat.type === "string"
                        ? cat.type.charAt(0).toUpperCase() + cat.type.slice(1).toLowerCase()
                        : cat.type,
                  }));
                // Filter for Property categories 
                const propertyCategories = normalizedCategories.filter(
                  (cat) => cat.type === "Property"
                );
                console.log("Property Categories:~~~~~~~~~~~~~~~~~~~~~~~~", propertyCategories);
                return (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {propertyCategories.length === 0 ? (
                        <div className="px-4 py-2 text-muted-foreground">
                          No property categories found
                        </div>
                      ) : (
                        propertyCategories.map((cat) => (
                          <SelectItem
                            key={cat._id || cat.id || ""}
                            value={cat._id || cat.id || ""}
                          >
                            {cat.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                );
              }}
            />
            {errors.category && (
              <span className="text-sm text-red-500">
                {errors.category.message}
              </span>
            )}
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
              label="Location (URL)"
              {...register("mapUrl")}
              error={errors.mapUrl?.message}
              placeholder="Enter location URL"
            />
            <FormInput
              label="Video Tour (URL)"
              {...register("videoUrl")}
              error={errors.videoUrl?.message}
              placeholder="Enter video URL"
            />
          </div>

          {/* Image Upload Section */}
          <div className="space-y-4">
            <Label>Property Images</Label>
            <div className="grid grid-cols-1 gap-4">
              <div className="border-2 border-dashed rounded-lg p-4 text-center">
                <Input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  id="image-upload"
                  onChange={handleImageUpload}
                />
                <Label
                  htmlFor="image-upload"
                  className="flex flex-col items-center justify-center py-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 rounded-md transition-colors"
                >
                  <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="font-medium">Click to upload images</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    SVG, PNG, JPG or GIF (max. 5MB per file)
                  </p>
                </Label>
              </div>

              {errors.images && (
                <p className="text-sm text-red-500 mt-1">
                  {errors.images.message}
                </p>
              )}

              {imageState.existingUrls.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Existing Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imageState.existingUrls.map((url, index) => (
                      <Card
                        key={`existing-${index}`}
                        className="overflow-hidden group relative"
                      >
                        <CardContent className="p-0">
                          <div className="relative aspect-square">
                            <ImageWithFallback
                              src={url}
                              alt={`Property image ${index + 1}`}
                              fill
                              className="w-full h-full object-cover"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="destructive"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeExistingImage(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="p-2 text-center text-xs truncate">
                            Existing Image {index + 1}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {imageState.newPreviewUrls.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">New Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imageState.newPreviewUrls.map((url, index) => (
                      <Card
                        key={`new-${index}`}
                        className="overflow-hidden group relative"
                      >
                        <CardContent className="p-0">
                          <div className="relative aspect-square">
                            <ImageWithFallback
                              src={url}
                              alt={`New property image ${index + 1}`}
                              fill
                              className="w-full h-full object-cover"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="destructive"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeNewImage(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="p-2 text-center text-xs truncate">
                            {imageState.newFiles[index]?.name ||
                              `New Image ${index + 1}`}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              type="button"
              onClick={() => {
                imageState.newPreviewUrls.forEach((url) =>
                  URL.revokeObjectURL(url)
                );
                setImageState({
                  newFiles: [],
                  newPreviewUrls: [],
                  existingUrls: [],
                });
                reset();
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? "Update Property" : "Add Property"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
