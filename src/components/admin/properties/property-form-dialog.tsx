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
import { ETHIOPIAN_CITIES } from "@/lib/constants/ethiopian-cities";
import { useGetAgents } from "@/hooks/agents/useAgents";
import { AppError, getErrorMessage } from "@/lib/error-handling";

interface ImageObject {
  url: string;
  publicId: string;
  _id: string;
  id: string;
}

interface PropertyFormDialogProps {
  initialData?: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const defaultPropertyData: PropertyFormData = {
  name: "",
  propertyStatus: PropertyStatus.Sell,
  furnishType: PropertyFurnished.Unfurnished,
  price: 0,
  floor: 0,
  rooms: { bedRooms: null, bathRooms: null },
  squareArea: "",
  category: "",
  agentId: "", 
  description: "",
  address: { 
    street: "", 
    city: "", 
    country: "Ethiopia" 
  },
  mapUrl: "",
  videoUrl: "",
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
  const { data: agents = [] } = useGetAgents();

  const [imageState, setImageState] = useState<{
    newFiles: File[];
    newPreviewUrls: string[];
    existingImages: ImageObject[];
  }>({
    newFiles: [],
    newPreviewUrls: [],
    existingImages: [],
  });

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PropertyFormData>({
    resolver: zodResolver(propertySchema),
    defaultValues: initialData
      ? transformInitialData(initialData)
      : defaultPropertyData,
  });

  // Watch the category value for debugging
  const selectedCategory = watch("category");
  useEffect(() => {
    if (initialData) {
      const transformedData = transformInitialData(initialData);
      console.log("Initial Data:", initialData);
      console.log("Transformed Data:", transformedData);
      console.log("Initial Image URLs:", initialData.imageUrls);
      
      // Ensure agentId is set from initialData with null check
      if (initialData.agent && initialData.agent._id) {
        transformedData.agentId = initialData.agent._id;
      }
      reset(transformedData);
      
      // Map the complete image objects
      const existingImages = initialData.imageUrls?.map(img => ({
        url: img.url,
        publicId: img.publicId,
        _id: img._id,
        id: img.id
      })) || [];
      
      console.log("Mapped Existing Images:", existingImages);
      
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages,
      });
    } else {
      reset(defaultPropertyData);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages: [],
      });
    }
  }, [initialData, reset]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      console.log("=== Handling Image Upload ===");
      if (!e.target.files || e.target.files.length === 0) return;

      const newFiles = Array.from(e.target.files);
      console.log("New files to upload:", newFiles);

      // Validate file types
      const invalidFiles = newFiles.filter(
        (file) => !file.type.startsWith("image/")
      );

      if (invalidFiles.length > 0) {
        toast.error("Invalid File Type", {
          description: "Please upload only image files (PNG, JPG, GIF, etc.).",
        });
        return;
      }

      // Validate file sizes (5MB limit)
      const oversizedFiles = newFiles.filter(
        (file) => file.size > 5 * 1024 * 1024
      );

      if (oversizedFiles.length > 0) {
        toast.error("File Too Large", {
          description: "Each image must be less than 5MB.",
        });
        return;
      }

      const newPreviewUrls = newFiles.map((file) => URL.createObjectURL(file));
      console.log("Generated preview URLs:", newPreviewUrls);

      setImageState((prev) => {
        const newState = {
          ...prev,
          newFiles: [...prev.newFiles, ...newFiles],
          newPreviewUrls: [...prev.newPreviewUrls, ...newPreviewUrls],
        };
        console.log("Updated image state:", newState);
        return newState;
      });
    } catch (error) {
      console.error("Error in handleImageUpload:", error);
      toast.error("Upload Error", {
        description: "Failed to process the uploaded images. Please try again.",
      });
    }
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

  const removeExistingImage = (publicId: string) => {
    console.log("=== Removing Existing Image ===");
    console.log("Public ID to remove:", publicId);
    console.log("Current existing images:", imageState.existingImages);
    
    setImageState((prev) => {
      const newUrls = prev.existingImages.filter(
        (image) => image.publicId !== publicId
      );
      console.log("Filtered existing images:", newUrls);
      
      setValue("imageUrls", newUrls, { shouldValidate: true });

      return {
        ...prev,
        existingImages: newUrls,
      };
    });
  };

  const onSubmit = async (data: PropertyFormData) => {
    try {
      console.log("=== Form Submission Debug ===");
      console.log("Form Data:", data);
      console.log("Image State:", imageState);
      console.log("Existing Images:", imageState.existingImages);
      console.log("New Files:", imageState.newFiles);

      console.log("=== Form Submission Debug ===");
      console.log("Form data before submission:", data);
      console.log("Available agents:", agents);
      console.log("Selected agent ID:", data.agentId);

      // For updates, ensure we have the agent ID
      if (initialData) {
        if (!data.agentId) {
          data.agentId = initialData.agent._id;
        }
      } else {
        if (!data.agentId) {
          toast.error("Agent Required", {
            description: "Please select an agent for this property.",
          });
          return;
        }
      }

      // Find the selected agent
      const selectedAgent = agents.find(agent => agent._id === data.agentId);
      console.log("Selected agent:", selectedAgent);

      if (!selectedAgent) {
        throw new AppError("Please select a valid agent", 400, "BAD_REQUEST");
      }

      // Find the category ID from the categories list
      const selectedCategory = categories.find(
        (cat) => cat._id === data.category || cat.name === data.category
      );

      if (!selectedCategory) {
        throw new AppError("Please select a valid category", 400, "BAD_REQUEST");
      }

      // Create base form data without optional fields
      const baseFormData = {
        name: data.name,
        propertyStatus: data.propertyStatus,
        furnishType: data.furnishType,
        price: data.price,
        floor: data.floor,
        squareArea: data.squareArea,
        category: selectedCategory._id,
        agentId: data.agentId,
        address: {
          ...data.address,
          country: "Ethiopia",
        },
        description: data.description || "",
        mapUrl: data.mapUrl || "",
        videoUrl: data.videoUrl || "",
      };

      // Only add optional fields if they have values
      const formData = {
        ...baseFormData,
        ...(data.rooms?.bedRooms || data.rooms?.bathRooms ? {
          rooms: {
            ...(data.rooms.bedRooms ? { bedRooms: data.rooms.bedRooms } : {}),
            ...(data.rooms.bathRooms ? { bathRooms: data.rooms.bathRooms } : {})
          }
        } : {}),
        ...(data.features && data.features.length > 0 ? { features: data.features } : {})
      };

      console.log("Final form data being submitted:", formData);

      if (initialData) {
        // For updates, handle both existing and new images
        const updateData = {
          ...formData,
          imageUrls: imageState.existingImages,
          images: imageState.newFiles,
        };
        
        console.log("=== Update Data ===");
        console.log("Update Data Object:", updateData);
        console.log("Existing Images in Update:", updateData.imageUrls);
        console.log("New Images in Update:", updateData.images);
        
        await updateProperty({
          id: initialData.id,
          data: updateData,
        });
        console.log("Update successful");
        toast.success("Property updated successfully");
      } else {
        // For new properties, only send new images
        const createData = {
          ...formData,
          images: imageState.newFiles,
          imageUrls: [],
        };
        console.log("=== Create Data ===");
        console.log("Create Data Object:", createData);
        console.log("New Images in Create:", createData.images);
        
        await createProperty(createData);
        console.log("Create successful");
        toast.success("Property created successfully");
      }

      onOpenChange(false);
      if (onSuccess) onSuccess();
      imageState.newPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages: [],
      });
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      toast.error("Error", {
        description: errorMessage,
      });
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
                name="propertyStatus"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(PropertyStatus).map((status) => (
                        <SelectItem key={`status-${status}`} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.propertyStatus && (
                <span className="text-sm text-red-500">
                  {errors.propertyStatus.message}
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
                        <SelectItem key={`furnished-${furnished}`} value={furnished}>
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
            {/* Price with thousands separator */}
            <Controller
              control={control}
              name="price"
              render={({ field }) => {
                let displayValue = "";
                if (
                  (typeof field.value === "number" && !isNaN(field.value)) ||
                  (typeof field.value === "string" && field.value && (field.value as string).trim() !== "")
                ) {
                  const num = Number(field.value);
                  displayValue = isNaN(num) ? "" : num.toLocaleString();
                }
                return (
                  <FormInput
                    label="Price"
                    type="text"
                    value={displayValue}
                    onChange={e => {
                      // Remove commas and non-digit except dot, then parse
                      const raw = e.target.value.replace(/,/g, "").replace(/[^\d.]/g, "");
                      const num = raw === "" ? "" : Number(raw);
                      field.onChange(num);
                    }}
                    error={errors.price?.message}
                    placeholder="Enter price"
                  />
                );
              }}
            />
            {/* Area with thousands separator */}
            <Controller
              control={control}
              name="squareArea"
              render={({ field }) => {
                let displayValue = "";
                if (
                  (typeof field.value === "number" && !isNaN(field.value)) ||
                  (typeof field.value === "string" && field.value && (field.value as string).trim() !== "")
                ) {
                  const num = Number(field.value);
                  displayValue = isNaN(num) ? "" : num.toLocaleString();
                }
                return (
                  <FormInput
                    label="Area"
                    type="text"
                    value={displayValue}
                    onChange={e => {
                      // Remove commas and non-digit except dot, then parse
                      const raw = e.target.value.replace(/,/g, "").replace(/[^\d.]/g, "");
                      // Allow empty string for area
                      field.onChange(raw);
                    }}
                    error={errors.squareArea?.message}
                    placeholder="Enter area"
                  />
                );
              }}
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
              {...register("rooms.bedRooms", { 
                valueAsNumber: true,
                setValueAs: (v) => {
                  const num = Number(v);
                  return isNaN(num) ? 0 : Math.max(0, num);
                }
              })}
              error={errors.rooms && "bedRooms" in errors.rooms ? (errors.rooms as any).bedRooms?.message : undefined}
              placeholder="Enter number of bedrooms"
            />
            <FormInput
              label="Bathrooms"
              type="number"
              {...register("rooms.bathRooms", { 
                valueAsNumber: true,
                setValueAs: (v) => {
                  const num = Number(v);
                  return isNaN(num) ? 0 : Math.max(0, num);
                }
              })}
              error={errors.rooms && "bathRooms" in errors.rooms ? (errors.rooms as any).bathRooms?.message : undefined}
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
            
            <div className="space-y-1">
              <Label>City</Label>
              <Controller
                control={control}
                name="address.city"
                render={({ field }) => (
                  <Select 
                    onValueChange={field.onChange} 
                    value={field.value}
                    defaultValue=""
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {ETHIOPIAN_CITIES.map((city) => (
                        <SelectItem key={`city-${city}`} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.address?.city && (
                <span className="text-sm text-red-500">
                  {errors.address.city.message}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <Label>Country</Label>
              <Controller
                control={control}
                name="address.country"
                defaultValue="Ethiopia"
                render={({ field }) => (
                  <Input
                    {...field}
                    value="Ethiopia"
                    disabled
                    className="bg-gray-100"
                  />
                )}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1 ">
            <Label>Category</Label>
            <Controller
              control={control}
              name="category"
              render={({ field }) => {
                // Get the current category name from the field value
                const currentCategoryName = typeof field.value === 'object' && field.value !== null
                  ? (field.value as any).name
                  : field.value;

                return (
                  <Select 
                    onValueChange={(value) => {
                      console.log("Category selected:", value);
                      field.onChange(value);
                    }} 
                    value={currentCategoryName}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.length === 0 ? (
                        <div className="px-4 py-2 text-muted-foreground">
                          No categories found
                        </div>
                      ) : (
                        categories.map((cat) => (
                          <SelectItem
                            key={`category-${cat._id}`}
                            value={cat.name}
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
          <FormInput
              label="Features"
              {...register("features", {
                setValueAs: (value: string | string[]) => {
                  if (!value) return [];
                  if (Array.isArray(value)) return value;
                  // Split by comma and trim whitespace from each feature
                  return value.split(',').map(feature => feature.trim()).filter(Boolean);
                }
              })}
              error={errors.features?.message}
              placeholder="Enter features separated by commas (e.g., Swimming Pool, Gym, Parking)"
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Agent</Label>
              <Controller
                control={control}
                name="agentId"
                render={({ field }) => {
                  // Get the current agent from initialData if it exists
                  const currentAgent = initialData?.agent;
                  const selectedAgent = agents.find(agent => agent._id === field.value);

                  return (
                    <Select 
                      onValueChange={(value) => {
                        console.log("Agent selected:", value);
                        field.onChange(value);
                      }} 
                      value={field.value}
                      defaultValue={currentAgent?._id || ""}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={currentAgent ? currentAgent.fullName : "Select agent"}>
                          {selectedAgent && (
                            <div className="flex flex-col">
                              <span className="font-medium">{selectedAgent.fullName}</span>
                              <span className="text-xs text-muted-foreground">{selectedAgent.email}</span>
                            </div>
                          )}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {agents.length === 0 ? (
                          <div className="px-4 py-2 text-muted-foreground">
                            No agents found
                          </div>
                        ) : (
                          agents.map((agent) => (
                            <SelectItem
                              key={`agent-${agent._id}`}
                              value={agent._id}
                            >
                              <div className="flex flex-col">
                                <span className="font-medium">{agent.fullName}</span>
                                <span className="text-xs text-muted-foreground">{agent.email}</span>
                              </div>
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  );
                }}
              />
              {errors.agentId && (
                <span className="text-sm text-red-500">
                  {errors.agentId.message}
                </span>
              )}
            </div>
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

              {imageState.existingImages.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Existing Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imageState.existingImages.map((image, index) => (
                      <Card
                        key={image.url}
                        className="overflow-hidden group relative"
                      >
                        <CardContent className="p-0">
                          <div className="relative aspect-square">
                            <ImageWithFallback
                              src={image.url!}
                              alt={`Property image ${index + 1}`}
                              fill
                              className="w-full h-full object-cover"
                            />
                            <Button
                              type="button"
                              size="icon"
                              variant="destructive"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeExistingImage(image.publicId!)}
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
                  existingImages: [],
                });
                reset();
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              disabled={isCreatingProperty || isUpdatingProperty}
            >
              {isCreatingProperty || isUpdatingProperty
                ? "Saving..."
                : initialData
                ? "Update Property"
                : "Add Property"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}