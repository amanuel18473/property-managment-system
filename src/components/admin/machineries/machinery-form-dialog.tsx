"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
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
import {
  Condition,
  AvailabilityType,
  Status,
  MachineryItem,
} from "@/types/machinery.type";
import {
  MachineryFormData,
  machinerySchema,
  transformInitialData,
} from "@/lib/validation/machinery-validation";
import FormInput from "@/components/shared/form-input";
import { Separator } from "@radix-ui/react-separator";
import { Card, CardContent } from "../../ui/card";
import ImageWithFallback from "../../shared/image-with-fallback";
import { Input } from "../../ui/input";
import { Upload, X } from "lucide-react";
import {
  useCreateMachinery,
  useUpdateMachinery,
} from "@/hooks/machineries/useMachineries";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useCategoryList } from "@/hooks/machineries/useMachineryCategory";
import { CategoryResponse, Category } from "@/types/category.type";
import { isAxiosError } from "axios";

interface MachineryFormDialogProps {
  initialData?: MachineryItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const defaultMachineryData: MachineryFormData = {
  name: "",
  brand: "",
  model: "",
  price: 0,
  quantity: 1,
  condition: Condition.New,
  videoUrl: undefined,
  imageUrls: [],
  images: [],
  description: undefined,
  availabilityType: AvailabilityType.Buy,
  status: Status.Active,
  address: {
    country: "",
    city: "",
    street: "",
  },
  category: "",
  subcategory: "",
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
    fuelType: undefined,
    enginePower: undefined,
    engineType: undefined,
  },
};

const handleApiError = (error: unknown) => {
  if (isAxiosError(error)) {
    const statusCode = error.response?.status;
    const errorMessage = error.response?.data?.message || error.message;

    switch (statusCode) {
      case 400:
        // Handle validation errors
        if (error.response?.data?.errors) {
          const validationErrors = error.response.data.errors;
          Object.entries(validationErrors).forEach(([field, messages]) => {
            toast.error(
              `${field}: ${Array.isArray(messages) ? messages[0] : messages}`
            );
          });
        } else {
          toast.error("Invalid Request", {
            description:
              errorMessage || "Please check your input and try again.",
          });
        }
        break;
      case 401:
        toast.error("Unauthorized", {
          description: "Please log in to continue.",
        });
        break;
      case 403:
        toast.error("Access Denied", {
          description: "You don't have permission to perform this action.",
        });
        break;
      case 404:
        toast.error("Not Found", {
          description: "The requested resource could not be found.",
        });
        break;
      case 413:
        toast.error("File Too Large", {
          description: "The uploaded image(s) exceed the maximum size limit.",
        });
        break;
      case 415:
        toast.error("Unsupported Media Type", {
          description: "The uploaded file type is not supported.",
        });
        break;
      case 500:
        toast.error("Server Error", {
          description: "An unexpected error occurred. Please try again later.",
        });
        break;
      default:
        if (error.request) {
          // Network error
          toast.error("Network Error", {
            description: "Please check your internet connection and try again.",
          });
        } else {
          toast.error("Error", {
            description: errorMessage || "An unexpected error occurred.",
          });
        }
    }
  } else if (error instanceof Error) {
    toast.error("Error", {
      description: error.message,
    });
  } else {
    toast.error("Unknown Error", {
      description: "An unexpected error occurred. Please try again.",
    });
  }
};

export function MachineryFormDialog({
  initialData,
  open,
  onOpenChange,
  onSuccess,
}: MachineryFormDialogProps) {
  console.log("initial data", initialData);
  const { data: categoryListResponse } = useCategoryList();

  const { mutateAsync: updateMachinery, isPending: isUpdatingMachinery } =
    useUpdateMachinery();

  const { mutateAsync: createMachinery, isPending: isCreatingMachinery } =
    useCreateMachinery();

  const [categoriesData, setCategoriesData] = useState<CategoryResponse>();
  const [selectedCategory, setSelectedCategory] = useState<Category>();
  const [selectedSubCategory, setSelectedSubCategory] = useState<
    Category["subCategories"][0] | undefined
  >();

  const [imageState, setImageState] = useState<{
    newFiles: File[];
    newPreviewUrls: string[];
    existingImages:
      | {
          url?: string;
          publicId?: string;
          id?: string;
          _id?: string;
        }[]
      | [];
  }>({
    newFiles: [],
    newPreviewUrls: [],
    existingImages: [],
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<MachineryFormData>({
    resolver: zodResolver(machinerySchema),
    defaultValues: defaultMachineryData,
  });

  const isBatched = watch("batch.isBatched");

  //******* useEffect setting initial data from props ********//
  useEffect(() => {
    if (initialData) {
      const transformedInitialData = transformInitialData({
        ...initialData,
      });
      const category = categoriesData?.data.find(
        (category) => category.id === initialData.category.id
      );
      setSelectedCategory(category);
      setSelectedSubCategory(
        category?.subCategories.find(
          (subCategory) => subCategory.id === initialData.subcategory.id
        )
      );

      reset({
        ...transformedInitialData,
        imageUrls: initialData.imageUrls || [""],
      });

      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages: transformedInitialData.imageUrls || [],
      });
    } else {
      reset(defaultMachineryData);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages: [],
      });
    }
  }, [initialData, reset]);

  //******* useEffect for revoking image URLs after component unmounts ********//
  // useEffect(() => {
  //   return () => {
  //     imageState.newPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
  //   };
  // }, [imageState.newPreviewUrls]);

  //******* useEffect for setting categories data from response ********//
  useEffect(() => {
    if (categoryListResponse) {
      setCategoriesData(categoryListResponse);
    }
  }, [categoryListResponse]);

  //*******  handling image uploads ********//
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      if (!e.target.files || e.target.files.length === 0) return;

      const newFiles = Array.from(e.target.files);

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

      setImageState((prev) => ({
        ...prev,
        newFiles: [...prev.newFiles, ...newFiles],
        newPreviewUrls: [...prev.newPreviewUrls, ...newPreviewUrls],
      }));

      setValue("images", newFiles, { shouldValidate: true });
    } catch {
      toast.error("Upload Error", {
        description: "Failed to process the uploaded images. Please try again.",
      });
    }
  };

  //*******  handling image removals ********//
  const removeNewImage = (targetUrl: string) => {
    setImageState((prev) => {
      const index = prev.newPreviewUrls.findIndex((url) => url === targetUrl);
      if (index === -1) return prev;

      // Revoke the URL of the image being removed
      URL.revokeObjectURL(targetUrl);

      const newPreviewUrls = prev.newPreviewUrls.filter(
        (url) => url !== targetUrl
      );
      const newFiles = prev.newFiles.filter((_, i) => i !== index);

      setValue("images", newFiles, { shouldValidate: true });

      return {
        ...prev,
        newFiles,
        newPreviewUrls,
      };
    });
  };

  //*******  handling image removals from existing images url ********//
  const removeExistingImage = (publicId: string) => {
    setImageState((prev) => {
      const newUrls = prev.existingImages.filter(
        (image) => image.publicId !== publicId
      );
      setValue("imageUrls", newUrls, { shouldValidate: true });

      return {
        ...prev,
        existingImages: newUrls,
      };
    });
  };

  const onSubmit = async (data: MachineryFormData) => {
    try {
      if (initialData) {
        await updateMachinery({
          id: initialData.id,
          data: {
            ...data,
            imageUrls: imageState.existingImages,
            images: imageState.newFiles,
          },
        });
        toast.success("Machinery updated successfully");
      } else {
        await createMachinery({
          data: {
            ...data,
            images: imageState.newFiles,
            imageUrls: [],
          },
        });
        toast.success("Machinery created successfully");
      }

      onOpenChange(false);
      if (onSuccess) onSuccess();
      imageState.newPreviewUrls.forEach((url) => URL.revokeObjectURL(url));
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingImages: [],
      });
    } catch (error: unknown) {
      handleApiError(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader className="py-2">
          <DialogTitle>
            {initialData ? "Edit" : "Add New"} Machinery
          </DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(onSubmit)}
          encType="multipart/form-data"
          className="space-y-6 text-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-start">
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
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-start">
            <FormInput
              placeholder="Enter price"
              label="Price"
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              error={errors.price?.message}
            />
            <FormInput
              placeholder="Enter quantity"
              label="Quantity"
              type="number"
              {...register("quantity", { valueAsNumber: true })}
              error={errors.quantity?.message}
            />
            <div className="space-y-1">
              <Label className="text-sm">Condition</Label>
              <Select
                defaultValue={initialData?.condition || Condition.New}
                onValueChange={(value) =>
                  setValue("condition", value as Condition, {
                    shouldValidate: true,
                  })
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
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-start">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                defaultValue={initialData?.status || Status.Active}
                onValueChange={(value) =>
                  setValue("status", value as Status, { shouldValidate: true })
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
            <div className="space-y-2">
              <Label>Availability</Label>
              <Select
                defaultValue={
                  initialData?.availabilityType || AvailabilityType.Buy
                }
                onValueChange={(value) =>
                  setValue("availabilityType", value as AvailabilityType, {
                    shouldValidate: true,
                  })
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
          </div>
          <div className="grid grid-cols-3 gap-4 justify-start">
            <FormInput
              placeholder="Enter city"
              label="City"
              {...register("address.city")}
              error={errors.address?.city?.message}
            />
            <FormInput
              placeholder="Enter country (optional)"
              label="Country"
              {...register("address.country")}
              error={errors.address?.country?.message}
            />
            <FormInput
              placeholder="Enter street (optional)"
              label="Street"
              {...register("address.street")}
              error={errors.address?.street?.message}
            />
          </div>
          <div className="grid grid-cols-2 gap-4 justify-start">
            <div>
              <Label>Is Batched</Label>
              <input
                type="checkbox"
                {...register("batch.isBatched")}
                className="ml-2"
              />
            </div>
            <FormInput
              placeholder="Enter serial number"
              label="Serial Number"
              disabled={!isBatched}
              {...register("batch.serialNumber")}
              error={errors.batch?.serialNumber?.message}
            />
          </div>

          <Separator className="my-6" />

          <div className="grid grid-cols-3 gap-4 justify-start">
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
          <div className="grid grid-cols-3 gap-4 justify-start">
            <FormInput
              placeholder="Enter fuel type"
              label="Fuel Type"
              {...register("specification.fuelType")}
              error={errors.specification?.fuelType?.message}
            />
            <FormInput
              placeholder="Enter engine power"
              label="Engine Power"
              {...register("specification.enginePower")}
              error={errors.specification?.enginePower?.message}
            />
            <FormInput
              placeholder="Enter engine type"
              label="Engine Type"
              {...register("specification.engineType")}
              error={errors.specification?.engineType?.message}
            />
          </div>
          {errors.specification && errors.specification.message && (
            <span className="text-sm text-red-500">
              {errors.specification.message}
            </span>
          )}
          <div className="grid grid-cols-2 gap-4 justify-start">
            <div className="space-y-1">
              <Label className="text-sm">Category</Label>
              <Select
                defaultValue={selectedCategory?.id}
                onValueChange={(value) => {
                  setSelectedCategory(
                    categoriesData?.data.find(
                      (category) => category.id === value
                    )
                  );
                  setValue("category", value, {
                    shouldValidate: true,
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select categories" />
                </SelectTrigger>
                <SelectContent>
                  {categoriesData?.data &&
                    Object.values(categoriesData.data).map((categories) => (
                      <SelectItem key={categories.id} value={categories.id}>
                        {categories.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <span className="text-sm text-red-500">
                  {errors.category?.message}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <Label className="text-sm">Sub Category</Label>
              <Select
                defaultValue={selectedSubCategory?.id}
                onValueChange={(value) => {
                  setSelectedSubCategory(
                    selectedCategory?.subCategories.find(
                      (subCategory) => subCategory.id === value
                    )
                  );
                  setValue("subcategory", value, {
                    shouldValidate: true,
                  });
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Sub categories" />
                </SelectTrigger>
                <SelectContent>
                  {selectedCategory &&
                    Object.values(selectedCategory.subCategories).map(
                      (subCategory) => (
                        <SelectItem key={subCategory.id} value={subCategory.id}>
                          {subCategory.name}
                        </SelectItem>
                      )
                    )}
                </SelectContent>
              </Select>
              {errors.subcategory && (
                <span className="text-sm text-red-500">
                  {errors.subcategory?.message}
                </span>
              )}
            </div>
          </div>
          <div className="space-y-4">
            <FormInput
              placeholder="Enter video URL"
              label="Video URL (Optional)"
              {...register("videoUrl")}
              error={errors.videoUrl?.message}
            />
            <Separator />

            {/* Image Upload Section */}
            <div className="space-y-4">
              <Label>Machinery Images</Label>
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
                                alt={`Machinery image ${index + 1}`}
                                fill
                                className="w-full h-full object-cover"
                              />
                              <Button
                                type="button"
                                size="icon"
                                variant="destructive"
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() =>
                                  removeExistingImage(image.publicId!)
                                }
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
                          key={url}
                          className="overflow-hidden group relative"
                        >
                          <CardContent className="p-0">
                            <div className="relative aspect-square">
                              <ImageWithFallback
                                src={url}
                                alt={`New machinery image ${index + 1}`}
                                fill
                                className="w-full h-full object-cover"
                              />
                              <Button
                                type="button"
                                size="icon"
                                variant="destructive"
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => removeNewImage(url)}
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

                {errors.imageUrls && (
                  <span className="text-sm text-red-500">
                    {errors.imageUrls.message}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="space-y-2">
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
              disabled={isCreatingMachinery || isUpdatingMachinery}
            >
              {isCreatingMachinery || isUpdatingMachinery
                ? "Saving..."
                : initialData
                ? "Update Machinery"
                : "Add Machinery"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
