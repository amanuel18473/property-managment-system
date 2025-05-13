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
import { PropertyItemss } from "@/types/property.type";

import FormInput from "@/components/shared/form-input";
import { propertySchema } from "@/lib/validation/property-validation";

interface PropertyDialogProps {
  onSave: (data: Partial<PropertyItemss>) => void;
  initialData?: PropertyItemss | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEFAULT_VALUES: Partial<PropertyItemss> = {
  title: "",
  price: "",
  address: "",
  city: "",
  images: [],
  description: "",
  features: [],
  rating: 0,
  views: 0,
  area: "",
  status: "Buy",
  agent: {
    name: "",
    phone: "",
    email: "",
    company: "",
  },
};

export function PropertyFormDialog({
  onSave,
  initialData,
  open,
  onOpenChange,
}: PropertyDialogProps) {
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

  const onSubmit = (data: Partial<PropertyItemss>) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit" : "Add New"} Property</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Title"
              {...register("title")}
              error={errors.title?.message}
              placeholder="Enter property title"
            />
            <FormInput
              label="Price"
              {...register("price")}
              error={errors.price?.message}
              placeholder="Enter price"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Address"
              {...register("address")}
              error={errors.address?.message}
              placeholder="Enter address"
            />
            <FormInput
              label="City"
              {...register("city")}
              error={errors.city?.message}
              placeholder="Enter city"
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

          <AgentFields register={register} errors={errors.agent} />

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

function AgentFields({ register, errors }: any) {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-4">
        <FormInput
          label="Agent Name"
          {...register("agent.name")}
          error={errors?.name?.message}
          placeholder="Agent Name"
        />
        <FormInput
          label="Agent Phone"
          {...register("agent.phone")}
          error={errors?.phone?.message}
          placeholder="Agent Phone"
        />
        <FormInput
          label="Agent Email"
          {...register("agent.email")}
          error={errors?.email?.message}
          placeholder="Agent Email"
          type="email"
        />
        <FormInput
          label="Agent Company"
          {...register("agent.company")}
          error={errors?.company?.message}
          placeholder="Agent Company"
        />
      </div>
    </div>
  );
}
