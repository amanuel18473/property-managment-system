import { z } from "zod";
import {
  Condition,
  AvailabilityType,
  Status,
  MachineryItem,
} from "@/types/machinery.type";

export const machinerySchema = z
  .object({
    name: z.string().trim().min(1, "Name is required"),
    brand: z.string().trim().min(1, "Brand is required"),
    model: z.string().trim().min(1, "Model is required"),
    price: z
      .number({
        required_error: "Price is required",
        invalid_type_error: "Price must be a number",
      })
      .min(0, "Price must be at least 0"),
    quantity: z
      .number({
        required_error: "Quantity is required",
        invalid_type_error: "Quantity must be a number",
      })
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
    imageUrls: z.array(z.string()),
    images: z.array(
      z
        .instanceof(File)
        .refine((file) => file.size <= 5 * 1024 * 1024, {
          message: "Image must be less than 5MB",
        })
        .refine((file) => file.type.startsWith("image/"), {
          message: "Only image files are allowed",
        })
        .optional()
    ),
    description: z.string().optional(),
    availabilityType: z.nativeEnum(AvailabilityType, {
      errorMap: () => ({ message: "Select an availability type" }),
    }),
    status: z.nativeEnum(Status, {
      errorMap: () => ({ message: "Select a valid status" }),
    }),
    location: z.string().trim().min(1, "Location is required"),
    categoryId: z.string().trim().min(1, "Category is required"),
    subCategoryId: z.string().trim().min(1, "Sub-category is required"),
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
      fuelType: z.string().optional(),
      enginePower: z.string().optional(),
      engineType: z.string().optional(),
    }),
  })
  .superRefine((data, ctx) => {
    if (data.imageUrls.length === 0 && data.images.length === 0) {
      ctx.addIssue({
        code: "custom",
        message: "At least one image is required",
        path: ["images"],
      });
    }
  });

export const transformInitialData = (
  item: MachineryItem
): MachineryFormData => {
  return {
    name: item.name || "",
    brand: item.brand || "",
    model: item.model || "",
    price: item.price || 0,
    quantity: item.quantity || 1,
    condition: item.condition || Condition.New,
    videoUrl: item.videoUrl || undefined,
    imageUrls:
      item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : [""],
    newImages: [],

    description: item.description || undefined,
    availabilityType: item.availabilityType || AvailabilityType.Buy,
    status: item.status || Status.Active,
    location: item.location || "",
    categoryId: item.category || "",
    subCategoryId: item.subCategory || "",
    batch: {
      isBatched: item.batch?.isBatched ?? false,
      serialNumber: item.batch?.serialNumber || undefined,
    },
    manufacturer: {
      name: item.manufacturer?.name || "",
      company: item.manufacturer?.company || "",
      year: item.manufacturer?.year || "",
    },
    specification: {
      fuelType: item.specification?.fuelType || undefined,
      enginePower: item.specification?.enginePower || undefined,
      engineType: item.specification?.engineType || undefined,
    },
  };
};

export type MachineryFormData = z.infer<typeof machinerySchema>;
