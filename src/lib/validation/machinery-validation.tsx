import { z } from "zod";
import { Condition, AvailabilityType, Status } from "@/types/machinery.type";

export const machinerySchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  brand: z.string().trim().min(1, "Brand is required"),
  model: z.string().trim().min(1, "Model is required"),
  price: z
    .number({ invalid_type_error: "Price must be a number" })
    .min(0, "Price must be greater than or equal to 0"),
  quantity: z
    .number({ invalid_type_error: "Quantity must be a number" })
    .int("Quantity must be an integer")
    .min(1, "Quantity must be at least 1"),
  condition: z.nativeEnum(Condition, {
    errorMap: () => ({ message: "Select a valid condition" }),
  }),
  videoUrl: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || /^https?:\/\/\S+$/.test(val), {
      message: "Video URL must be valid",
    }),
  imageUrls: z
    .array(z.string().url("Each image must be a valid URL"))
    .min(1, "At least one image is required"),
  description: z.string().optional(),
  availabilityType: z.nativeEnum(AvailabilityType, {
    errorMap: () => ({ message: "Select an availability type" }),
  }),
  status: z.nativeEnum(Status, {
    errorMap: () => ({ message: "Select a valid status" }),
  }),
  location: z.string().trim().min(1, "Location is required"),
  category: z.string().trim().min(1, "Category is required"),
  subCategory: z.string().trim().min(1, "Sub-category is required"),
  batch: z
    .object({
      isBatched: z.boolean(),
      serialNumber: z.string().optional(),
    })
    .superRefine((val, ctx) => {
      if (
        val.isBatched &&
        (!val.serialNumber || val.serialNumber.trim() === "")
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["serialNumber"],
          message: "Serial number is required when machinery is batched",
        });
      }
    }),
  manufacturer: z.object({
    name: z.string().trim().min(1, "Manufacturer name is required"),
    company: z.string().trim().min(1, "Company is required"),
    year: z
      .string()
      .trim()
      .regex(/^(19|20)\d{2}$/, "Enter a valid year (e.g., 2020)"),
  }),
  specification: z.object({
    fullType: z.string().optional(),
    enginePower: z.string().optional(),
    engineType: z.string().optional(),
  }),
});

export type MachineryFormData = z.infer<typeof machinerySchema>;
