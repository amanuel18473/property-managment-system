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
  imageUrls: [""],
  images: [],
  description: undefined,
  availabilityType: AvailabilityType.Buy,
  status: Status.Active,
  location: "",
  categoryId: "",
  subCategoryId: "",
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

export function MachineryFormDialog({
  initialData,
  open,
  onOpenChange,
  onSuccess,
}: MachineryFormDialogProps) {
  console.log("initial data", initialData);
  const { data: categoryListResponse, isLoading: isLoadingCategory } =
    useCategoryList();

  const { mutateAsync: updateMachinery, isPending: isUpdatingMachinery } =
    useUpdateMachinery();

  const { mutateAsync: createMachinery, isPending: isCreatingMachinery } =
    useCreateMachinery();

  const [categoriesData, setCategoriesData] = useState<CategoryResponse>();
  const [selectedCategory, setSelectedCategory] = useState<Category>();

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
    watch,
    setValue,
    formState: { errors },
  } = useForm<MachineryFormData>({
    resolver: zodResolver(machinerySchema),
    defaultValues: initialData || defaultMachineryData,
  });

  const isBatched = watch("batch.isBatched");

  //******* useEffect setting initial data from props ********//
  useEffect(() => {
    if (initialData) {
      const selectedCategory = categoriesData?.data.find(
        (category) => category.name === initialData.category
      );

      const selectedSubCategory = selectedCategory?.subCategories?.find(
        (sub) => sub.name === initialData.subCategory
      );

      setSelectedCategory(selectedCategory);

      const transformedInitialData = transformInitialData({
        ...initialData,
        category: selectedCategory?.id || "",
        subCategory: selectedSubCategory?.id || "",
      });

      console.log(transformInitialData);

      reset({
        ...transformedInitialData,
        imageUrls: initialData.imageUrls || [""],
      });

      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: transformedInitialData.imageUrls || [],
      });
    } else {
      reset(defaultMachineryData);
      setImageState({
        newFiles: [],
        newPreviewUrls: [],
        existingUrls: [],
      });
    }
  }, [initialData, categoriesData, reset]);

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
    if (!e.target.files || e.target.files.length === 0) return;

    const newFiles = Array.from(e.target.files);
    const newPreviewUrls = newFiles.map((file) => URL.createObjectURL(file));

    setImageState((prev) => ({
      ...prev,
      newFiles: [...prev.newFiles, ...newFiles],
      newPreviewUrls: [...prev.newPreviewUrls, ...newPreviewUrls],
    }));

    setValue("images", newFiles, { shouldValidate: true });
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
  const removeExistingImage = (targetUrl: string) => {
    setImageState((prev) => {
      const newUrls = prev.existingUrls.filter((url) => url !== targetUrl);
      setValue("imageUrls", newUrls, { shouldValidate: true });

      return {
        ...prev,
        existingUrls: newUrls,
      };
    });
  };

  const onSubmit = async (data: MachineryFormData) => {
    try {
      if (initialData) {
        const res = await updateMachinery({
          id: initialData.id,
          data: {
            ...data,
            imageUrls: imageState.existingUrls,
            images: imageState.newFiles,
          },
        });
        console.log("res", res);
        toast.success("Machinery updated successfully");
      } else {
        console.log("form data befor sent", {
          ...data,
          images: imageState.newFiles,
        });
        const res = await createMachinery({
          data: {
            ...data,
            images: imageState.newFiles,
          },
        });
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
            <FormInput
              placeholder="Enter location"
              label="Location"
              {...register("location")}
              error={errors.location?.message}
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
                  setValue("categoryId", value, {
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
              {errors.categoryId && (
                <span className="text-sm text-red-500">
                  {errors.categoryId?.message}
                </span>
              )}
            </div>

            <div className="space-y-1">
              <Label className="text-sm">Sub Category</Label>
              <Select
                defaultValue={selectedCategory?.subCategories[0]?.id}
                onValueChange={(value) =>
                  setValue("subCategoryId", value, {
                    shouldValidate: true,
                  })
                }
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
              {errors.categoryId && (
                <span className="text-sm text-red-500">
                  {errors.subCategoryId?.message}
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

                {imageState.existingUrls.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">Existing Images</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {imageState.existingUrls.map((url, index) => (
                        <Card
                          key={url}
                          className="overflow-hidden group relative"
                        >
                          <CardContent className="p-0">
                            <div className="relative aspect-square">
                              <ImageWithFallback
                                src={url}
                                alt={`Machinery image ${index + 1}`}
                                fill
                                className="w-full h-full object-cover"
                              />
                              <Button
                                type="button"
                                size="icon"
                                variant="destructive"
                                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={() => removeExistingImage(url)}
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
                  existingUrls: [],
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
