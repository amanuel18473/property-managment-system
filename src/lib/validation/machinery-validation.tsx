import { z } from "zod";
import {
  Condition,
  AvailabilityType,
  Status,
  MachineryItem,
} from "@/types/machinery.type";

export const machinerySchema = z
  .object({
    name: z
      .string({
        invalid_type_error: "Name must be a string",
        description: "Enter the name of the machinery",
        message: "Name must be a string",
        required_error: "Name is required",
      })
      .trim()
      .min(3, "Name is required"),
    brand: z
      .string({
        invalid_type_error: "Brand must be a string",
        description: "Enter the brand of the machinery",
        message: "Brand must be a string",
      })
      .trim(),
    model: z
      .string({
        invalid_type_error: "Model must be a string",
        description: "Enter the model of the machinery",
        message: "Model must be a string",
      })
      .trim(),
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
      .string({
        invalid_type_error: "Video URL must be a string",
        description: "Enter the video URL of the machinery",
        message: "Video URL must be a string",
      })
      .trim()
      .optional()
      .refine((val) => !val || /^https?:\/\/\S+$/.test(val), {
        message: "Video URL must be valid",
      }),
    imageUrls: z.array(
      z.object({
        url: z.string().url("Invalid image URL").optional(),
        publicId: z.string().optional(),
        id: z.string().optional(),
        _id: z.string().optional(),
      })
    ),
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
    address: z.object({
      country: z
        .string({
          invalid_type_error: "Country must be a string",
          description: "Enter the country of the machinery",
        })
        .trim()
        .optional(),
      city: z
        .string({
          invalid_type_error: "City must be a string",
          description: "Enter the city of the machinery",
          required_error: "City is required",
        })
        .trim()
        .min(1, "City is required"),
      street: z
        .string({
          invalid_type_error: "Street must be a string",
          description: "Enter the street of the machinery",
        })
        .trim()
        .optional(),
    }),
    category: z.string().trim().min(1, "Category is required"),
    subcategory: z.string().trim().min(1, "Sub-category is required"),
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
      name: z
        .string({
          invalid_type_error: "Manufaturor must be string",
          description: "Name of the manufacturer",
          required_error: "Manufacturer name is required",
        })
        .trim()
        .min(3, "Manufacturer name is required"),
      company: z
        .string({
          invalid_type_error: "Company must be string",
          description: "Company of the manufacturer",
          required_error: "Company is required",
        })
        .trim()
        .min(1, "Company is required"),
      year: z
        .string({
          invalid_type_error: "Year must be a string",
          description: "Year of the manufacturer",
          required_error: "Year is required",
        })
        .trim()
        .regex(/^(19|20)\d{2}$/, "Enter a valid year (e.g., 2025)"),
    }),
    specification: z.object({
      fuelType: z
        .string({
          invalid_type_error: "Fuel type must be a string",
          description: "Enter the fuel type of the machinery",
        })
        .optional(),
      enginePower: z
        .string({
          invalid_type_error: "Engine power must be a string",
          description: "Enter the engine power of the machinery",
        })
        .optional(),
      engineType: z
        .string({
          invalid_type_error: "Engine type must be a string",
          description: "Enter the engine type of the machinery",
        })
        .optional(),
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
    price: parseInt(item.price) || 0,
    quantity: item.quantity || 1,
    condition: item.condition || Condition.New,
    videoUrl: item.videoUrl || undefined,
    imageUrls:
      item.imageUrls && item.imageUrls.length > 0 ? item.imageUrls : [],
    images: [],
    description: item.description || undefined,
    availabilityType: item.availabilityType || AvailabilityType.Buy,
    status: item.status || Status.Active,
    address: {
      country: item.address?.country || "",
      city: item.address?.city || "",
      street: item.address?.street || "",
    },
    category: item.category.id || "",
    subcategory: item.subcategory.id || "",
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
