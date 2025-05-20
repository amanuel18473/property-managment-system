"use client";

import { useEffect, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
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
import { Property } from "@/types/property.type";
import { useCategories } from "@/hooks/properties/useCategories";
import FormInput from "@/components/shared/form-input";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface PropertyDialogProps {
  onSave: (data: Partial<Property>) => void;
  initialData?: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEFAULT_VALUES: any = {
  name: "",
  status: "sell",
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
  // furnished: "",
  floor: "",
  videoURL: "",
};

// Helper to safely extract error messages
function getErrorMessage(error: unknown): string | undefined {
  if (!error) return undefined;
  if (typeof error === "string") return error;
  if (typeof (error as any).message === "string") return (error as any).message;
  return undefined;
}

export function PropertyFormDialog({
  onSave,
  initialData,
  open,
  onOpenChange,
}: PropertyDialogProps) {
  const { data: categories = [] } = useCategories();

  const defaultValues = useMemo(() => {
    return initialData ?? DEFAULT_VALUES;
  }, [initialData]);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

 const onSubmit = (data: any) => {
    console.log("Form data__________________:", data);

  const parsed: Record<string, any> = {
    name: data.name,
    status: data.status,
    furnished: data.furnished,
    price: Number(data.price),
    area: data.area,
    floor: Number(data.floor),
    rooms: {
      bedRooms: Number(data.rooms?.bedRooms),
      bathRooms: Number(data.rooms?.bathRooms),
    },
    address: {
      street: data.address?.street || "",
      city: data.address?.city || "",
      country: data.address?.country || "",
    },
    location: data.location,
    category: typeof data.category === "string" ? data.category : "",
    agency: typeof data.agency === "string" ? data.agency : "",
    description: data.description,
    videoURL: data.videoURL,
    images: typeof data.images === "string"
      ? data.images.split(",").map((s: string) => s.trim()).filter(Boolean)
      : Array.isArray(data.images)
        ? data.images
        : data.images
          ? [String(data.images)]
          : [],
    features: typeof data.features === "string"
      ? data.features.split(",").map((s: string) => s.trim()).filter(Boolean)
      : Array.isArray(data.features) ? data.features : [],
  };
    console.log("Form data~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~:", data);

  onSave(parsed);
  onOpenChange(false);
};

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
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              label="Name"
              {...register("name")}
              error={getErrorMessage(errors.name)}
              placeholder="Enter property name"
            />
            <div className="grid grid-cols-2 gap-4">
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
                        <SelectItem value="sell">Buy</SelectItem>
                        <SelectItem value="rent">Rent</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                {getErrorMessage(errors.status) && (
                  <span className="text-sm text-red-500">
                    {getErrorMessage(errors.status)}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Controller
                  control={control}
                  name="category"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.isArray(categories) &&
                          categories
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
                {getErrorMessage(errors["category"]) && (
                  <span className="text-sm text-red-500">
                    {getErrorMessage(errors["category"])}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Price"
                {...register("price")}
                error={getErrorMessage(errors.price)}
                placeholder="Enter price"
                type="number"
              />
              <FormInput
                label="Street"
                {...register("address.street")}
                error={getErrorMessage(errors["address.street"])}
                placeholder="Enter street"
              />
              <FormInput
                label="City"
                {...register("address.city")}
                error={getErrorMessage(errors["address.city"])}
                placeholder="Enter city"
              />
              <FormInput
                label="Country"
                {...register("address.country")}
                error={getErrorMessage(errors["address.country"])}
                placeholder="Enter country"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Enter description"
              />
              {getErrorMessage(errors.description) && (
                <span className="text-sm text-red-500">
                  {getErrorMessage(errors.description)}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Area"
                {...register("area")}
                error={getErrorMessage(errors.area)}
                placeholder="Enter area"
              />
              <FormInput
                label="Floor"
                {...register("floor")}
                error={getErrorMessage(errors.floor)}
                placeholder="Enter floor"
              />
              <FormInput
                label="Furnished"
                {...register("furnished")}
                error={getErrorMessage(errors.furnished)}
                placeholder="Enter furnished status"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Latitude,Longitude"
                {...register("location")}
                error={getErrorMessage(errors.location)}
                placeholder="e.g. 8.9806,38.7578"
              />
              <FormInput
                label="Video URL"
                {...register("videoURL")}
                error={getErrorMessage(errors.videoURL)}
                placeholder="Enter video URL"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Agency"
                {...register("agency")}
                error={getErrorMessage(errors.agency)}
                placeholder="Enter agency name"
              />
              <FormInput
                label="Images (comma separated URLs)"
                {...register("images")}
                error={getErrorMessage(errors.images)}
                placeholder="image1.jpg, image2.jpg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormInput
                label="Bedrooms"
                {...register("rooms.bedRooms")}
                error={getErrorMessage(errors["rooms.bedRooms"])}
                placeholder="Enter number of bedrooms"
                type="number"
              />
              <FormInput
                label="Bathrooms"
                {...register("rooms.bathRooms")}
                error={getErrorMessage(errors["rooms.bathRooms"])}
                placeholder="Enter number of bathrooms"
                type="number"
              />
            </div>

            <div className="flex justify-end pt-4">
              <Button type="submit">
                {initialData ? "Update Property" : "Create Property"}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AgentFields({
  register,
  errors,
}: {
  register: UseFormRegister<Partial<Property>>;
  errors: FieldErrors<Partial<Property>>;
}) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="Agent Name"
          {...register("agency.contact.name")}
          error={getErrorMessage(errors.agency?.contact?.name)}
          placeholder="Agent Name"
        />
        <FormInput
          label="Agent Phone"
          {...register("agency.contact.phone")}
          error={getErrorMessage(errors.agency?.contact?.phone)}
          placeholder="Agent Phone"
        />
        <FormInput
          label="Agent Email"
          {...register("agency.contact.email")}
          error={getErrorMessage(errors.agency?.contact?.email)}
          placeholder="Agent Email"
          type="email"
        />
        <FormInput
          label="Agent Company"
          {...register("agency.name")}
          error={getErrorMessage(errors.agency?.name)}
          placeholder="Agent Company"
        />
      </div>
    </div>
  );
}
