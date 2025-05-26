"use client";

import { useEffect, useMemo, useState } from "react";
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
impo
import { Property } from "@/types/property.type";
// Define the form default values and types directly, using the expected structure
const DEFAULT_VALUES = {
  name: "",
  status: "sell",
  furnished: "",
  price: 0,
  area: "",
  floor: 0,
  rooms: { bedRooms: 0, bathRooms: 0 },
  address: { street: "", city: "", country: "" },
  location: "",
  category: "",
  description: "",
  videoURL: "",
  images: [] as string[],
  features: [] as string[],
};

type FormData = typeof DEFAULT_VALUES;

function getErrorMessage(error: unknown): string | undefined {
  if (!error) return undefined;
  if (typeof error === "string") return error;
  if (typeof error === "object" && error !== null && "message" in error && typeof (error as { message?: unknown }).message === "string") {
    return (error as { message: string }).message;
  }
  return undefined;
}

interface PropertyDialogProps {
  initialData?: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: Partial<Property>) => void;
}

export function PropertyFormDialog({
  initialData,
  open,
  onOpenChange,
  onSave,
}: PropertyDialogProps) {
  const { data: categories = [] } = useCategories();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields },
  } = useForm<FormData>({
    defaultValues: DEFAULT_VALUES,
  });

  const [imageState, setImageState] = useState<{
    newFiles: File[];
    newPreviewUrls: string[];
    existingUrls: string[];
  }>({
    newFiles: [],
    newPreviewUrls: [],
    existingUrls: [],
  });

  useEffect(() => {
    if (initialData) {
      // Initialize image state with existing images
      const existingImages = Array.isArray(initialData.images) 
        ? initialData.images 
        : typeof initialData.images === "string"
          ? initialData.images.split(",").map((s: string) => s.trim()).filter(Boolean)
          : [];

      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: existingImages,
      });

      // Transform initial data to match form structure
      const formData: FormData = {
        name: initialData.name,
        status: initialData.status,
        furnished: initialData.furnished,
        price: initialData.price,
        area: initialData.area,
        floor: initialData.floor || 0,
        rooms: initialData.rooms,
        address: initialData.address,
        category: typeof initialData.category === "object" && initialData.category?.id 
          ? initialData.category.id 
          : "",
        description: initialData.description,
        location: initialData.location,
        videoURL: initialData.videoURL,
        features: initialData.features || [],
        images: existingImages,
      };

      reset(formData);
    } else {
      reset(DEFAULT_VALUES);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: [],
      });
    }
  }, [initialData, reset]);

  // Cleanup image URLs when component unmounts
  useEffect(() => {
    return () => {
      imageState.newPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [imageState.newPreviewUrls]);

  const onSubmit = async (data: typeof DEFAULT_VALUES) => {
    console.log("Submitting property data:", data);
    try {
      // Only include dirty fields if updating
      let filteredData = data;
      if (initialData) {
        filteredData = Object.keys(dirtyFields).reduce((acc, key) => {
          
          acc[key] = data[key];
          return acc;
        }, {} as typeof DEFAULT_VALUES);
      }

      // Convert FormData to a plain object for the API
      const propertyData: Partial<Property> = {
        name: filteredData.name,
        status: filteredData.status,
        furnished: filteredData.furnished,
        price: filteredData.price,
        area: filteredData.area,
        floor: filteredData.floor,
        rooms: filteredData.rooms,
        address: filteredData.address,
        category: {
          id: filteredData.category,
        },
        description: filteredData.description,
        location: filteredData.location,
        videoURL: filteredData.videoURL,
        features: Array.isArray(filteredData.features)
          ? filteredData.features
          : typeof filteredData.features === "string"
            ? (filteredData.features as string).split(",").map((s: string) => s.trim()).filter(Boolean)
            : [],
        images: [...imageState.existingUrls, ...imageState.newFiles],
      };

      console.log("Submitting property data:", propertyData);
      onSave(propertyData);
      onOpenChange(false);
      toast.success(initialData ? "Property updated successfully" : "Property created successfully");
    } catch (error) {
      console.error("Error creating property:", error);
      let message = "An error occurred";
      const isNetworkError =
        typeof error === 'object' && error !== null &&
        (("message" in error && typeof (error as { message?: unknown }).message === "string" && (error as { message: string }).message === "Network Error") ||
         ("code" in error && typeof (error as { code?: unknown }).code === "string" && (error as { code: string }).code === 'ERR_NETWORK'));
      if (isNetworkError || !window.navigator.onLine) {
        message = "No internet connection. Please check your network and try again.";
      } else if (typeof error === 'object' && error !== null) {
        if ("response" in error && error.response && typeof error.response === 'object') {
          const response = error.response as { data?: { message?: string } };
          if (response.data && typeof response.data.message === 'string') {
            message = response.data.message;
          }
        } else if ("message" in error && typeof (error as { message?: unknown }).message === "string") {
          message = (error as { message: string }).message;
        }
      }
ing } };
          if (response.data?.message) {
            message = response.data.message;
          }
        } else {
          message = error.message;
        }
      }

      toast.error(message);
      console.log("Error details:", error);
    }
  };

  // Handle image upload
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

  // Remove new image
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

  // Remove existing image
  const removeExistingImage = (index: number) => {
    setImageState((prev) => ({
      ...prev,
      existingUrls: prev.existingUrls.filter((_, i) => i !== index),
    }));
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                      {(categories as Array<{ id?: string; _id?: string; name: string; type?: string }>)
                        .filter((cat) => cat.type === "Property")
                        .map((cat) => (
                          <SelectItem
                            key={cat._id || cat.id || ''}
                            value={cat._id || cat.id || ''}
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
                  id="property-image-upload"
                  onChange={handleImageUpload}
                />
                <Label
                  htmlFor="property-image-upload"
                  className="flex flex-col items-center justify-center py-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900 rounded-md transition-colors"
                >
                  <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                  <p className="font-medium">Click to upload images</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    SVG, PNG, JPG or GIF (max. 5MB per file)
                  </p>
                </Label>
              </div>

              {/* Preview Existing Images */}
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

              {/* Preview New Images */}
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
                            {imageState.newFiles[index]?.name || `New Image ${index + 1}`}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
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
}  />
            {/* <FormInput
              label="Agency"
              {...register("agency")}
              error={getErrorMessage(errors.agency)}
              placeholder="Enter agency ID"
            /> */}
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
eviewUrls: [], existingUrls: [] });
                reset();
                onOpenChange(false);
              }}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isCreatingProperty || isUpdatingProperty}>
              {isCreatingProperty || isUpdatingProperty
                ? "Saving..."
                : initialData
                ? "Update Property"
                : "Create Property"}
           className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeNewImage(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="p-2 text-center text-xs truncate">
                            {imageState.newFiles[index]?.name || `New Image ${index + 1}`}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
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