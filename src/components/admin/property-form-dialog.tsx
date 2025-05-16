"use client";

import { useEffect, useMemo } from "react";
import { useForm, Controller, FieldErrors, UseFormRegister } from "react-hook-form";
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
import { propertySchema } from "@/lib/validation/property-validation";

interface PropertyDialogProps {
  onSave: (data: Partial<Property>) => void;
  initialData?: Property | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEFAULT_VALUES: Partial<Property> = {
  name: "",
  price: 0,
  address: { street: "", city: "", country: "" },
  description: "",
  area: "",
  status: "Buy",
  agency: { id: "", name: "", contact: { phone: "", email: "" } },
  rooms: { bedRooms: 0, bathRooms: 0 },
  additionalFeatures: [],
  location: "",
  images: [],
  furnished: "",
  floor: 0,
  duration: { startDate: new Date().toISOString(), endDate: new Date().toISOString() },
  category: { id: "", name: "" },
};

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
  } = useForm({
    resolver: yupResolver(propertySchema),
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const onSubmit = (data: Partial<Property>) => {
    onSave(data);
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Name"
              {...register("name")}
              error={errors.name?.message}
              placeholder="Enter property name"
            />
            <FormInput
              label="Price"
              {...register("price")}
              error={errors.price?.message}
              placeholder="Enter price"
              type="number"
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

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              {...register("description")}
              placeholder="Enter description"
            />
            {errors.description?.message && (
              <span className="text-sm text-red-500">
                {errors.description.message}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Area"
              {...register("area")}
              error={errors.area?.message}
              placeholder="Enter area"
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
              {errors.status?.message && (
                <span className="text-sm text-red-500">
                  {errors.status.message}
                </span>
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
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.isArray(categories) && categories
                        .filter((cat: any) => cat.type === "Property")
                        .map((cat: any) => (
                          <SelectItem key={cat._id || cat.id} value={cat._id || cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category?.id && (
                <span className="text-sm text-red-500">
                  {errors.category.id.message}
                </span>
              )}
            </div>
          </div>

          <AgentFields register={register} errors={errors} />

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? "Update" : "Add"} Property
            </Button>
          </div>
        </form>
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
          error={errors.agency?.contact?.name?.message}
          placeholder="Agent Name"
        />
        <FormInput
          label="Agent Phone"
          {...register("agency.contact.phone")}
          error={errors.agency?.contact?.phone?.message}
          placeholder="Agent Phone"
        />
        <FormInput
          label="Agent Email"
          {...register("agency.contact.email")}
          error={errors.agency?.contact?.email?.message}
          placeholder="Agent Email"
          type="email"
        />
        <FormInput
          label="Agent Company"
          {...register("agency.name")}
          error={errors.agency?.name?.message}
          placeholder="Agent Company"
        />
      </div>
    </div>
  );
}
