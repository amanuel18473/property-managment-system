"use client";

import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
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
import { Condition, AvailabilityType, Status } from "@/types/machinery.type";
import {
  MachineryFormData,
  machinerySchema,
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

interface MachineryFormDialogProps {
  initialData?: MachineryFormData | null;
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
};

export function MachineryFormDialog({
  initialData,
  open,
  onOpenChange,
  onSuccess,
}: MachineryFormDialogProps) {
  const { mutateAsync: updateMachinery, isPending: isUpdatingMachinery } =
    useUpdateMachinery();

  const { mutateAsync: createMachinery, isPending: isCreatingMachinery } =
    useCreateMachinery();

  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<MachineryFormData>({
    resolver: zodResolver(machinerySchema),
    defaultValues: initialData || defaultMachineryData,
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
        imageUrls: initialData.imageUrls || [],
      });
    } else {
      reset();
      setImageFiles([]);
      setImagePreviewUrls([]);
    }
  }, [initialData, reset, open]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const newFiles = Array.from(e.target.files);
    setImageFiles((prev) => [...prev, ...newFiles]);

    const newPreviewUrls = newFiles.map((file) => URL.createObjectURL(file));
    setImagePreviewUrls((prev) => [...prev, ...newPreviewUrls]);

    // Add empty strings to imageUrls for each new file
    // These will be replaced with actual URLs after upload
    newFiles.forEach(() => append(""));
  };

  const removeImage = (index: number) => {
    // Remove from preview and files array
    setImagePreviewUrls((prev) => prev.filter((_, i) => i !== index));
    setImageFiles((prev) => prev.filter((_, i) => i !== index));

    // Remove from form
    remove(index);
  };

  const onSubmit = async (data: MachineryFormData) => {
    try {
      if (initialData) {
        await updateMachinery({ id: initialData.id, ...data });
      } else {
        await createMachinery(data);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-sm">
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
            <div className="space-y-1">
              <Label className="text-sm">Condition</Label>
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
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 justify-start">
            <div className="space-y-2">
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
            <div className="space-y-2">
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
          <div className="grid grid-cols-2 gap-4 justify-start">
            <div>
              <Label>Is Batched</Label>
              <input
                type="checkbox"
                {...register("batch.isBatched")}
                className="mt-2"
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
              {...register("specification.fullType")}
              error={errors.specification?.fullType?.message}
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
          <div className="space-y-4">
            <FormInput
              placeholder="Enter video URL"
              label="Video URL (Optional)"
              {...register("videoUrl")}
              error={errors.videoUrl?.message}
            />
            <Separator />
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Images & Media</h3>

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
                        SVG, PNG, JPG or GIF (max. 10MB per file)
                      </p>
                    </Label>
                  </div>

                  {imagePreviewUrls.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium">Uploaded Images</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {imagePreviewUrls.map((url, index) => (
                          <Card
                            key={index}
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
                                  onClick={() => removeImage(index)}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                              <div className="p-2 text-center text-xs truncate">
                                {imageFiles[index]?.name}
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <FormInput
                  placeholder="Enter YouTube or Vimeo URL"
                  label="Video URL (Optional)"
                  {...register("videoUrl")}
                  error={errors.videoUrl?.message}
                />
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
