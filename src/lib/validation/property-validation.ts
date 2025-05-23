import { z } from "zod";
import { Property } from "@/types/property.type";

export const PropertyStatus = {
  buy: "buy",
  rent: "rent",
  rented: "rented",
  sold: "sold",
} as const;

export const PropertyFurnished = {
  "semi-furnished": "semi-furnished",
  furnished: "furnished",
  unfurnished: "unfurnished",
} as const;

export const propertySchema = z
  .object({
    name: z.string().trim().min(1, "Name is required"),
    status: z.nativeEnum(PropertyStatus, {
      errorMap: () => ({ message: "Select a valid status" }),
    }),
    furnished: z.nativeEnum(PropertyFurnished, {
      errorMap: () => ({ message: "Select a valid furnished status" }),
    }),
    price: z
      .number({
        required_error: "Price is required",
        invalid_type_error: "Price must be a number",
      })
      .min(0, "Price must be at least 0"),
    floor: z
      .number({
        required_error: "Floor is required",
        invalid_type_error: "Floor must be a number",
      })
      .min(0, "Floor must be a non-negative number"),
    rooms: z.object({
      bedRooms: z
        .number({
          required_error: "Number of bedrooms is required",
          invalid_type_error: "Bedrooms must be a number",
        })
        .min(0, "Bedrooms must be a non-negative number"),
      bathRooms: z
        .number({
          required_error: "Number of bathrooms is required",
          invalid_type_error: "Bathrooms must be a number",
        })
        .min(0, "Bathrooms must be a non-negative number"),
    }),
    area: z.string().trim().min(1, "Area is required"),
    category: z.string().trim().min(1, "Category is required"),
    agency: z.string().trim().min(1, "Agency is required"),
    description: z.string().trim().min(1, "Description is required"),
    address: z.object({
      street: z.string().trim().min(1, "Street is required"),
      city: z.string().trim().min(1, "City is required"),
      country: z.string().trim().min(1, "Country is required"),
    }),
    location: z.string().url("Invalid URL format").optional(),
    videoURL: z.string().url("Invalid URL format").optional(),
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
    features: z.array(z.string().trim().min(1, "Feature cannot be empty")),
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

export type PropertyFormData = z.infer<typeof propertySchema>;

export const transformInitialData = (item: Property): PropertyFormData => {
  return {
    name: item.name || "",
    status: (item.status as keyof typeof PropertyStatus) || PropertyStatus.buy,
    furnished:
      (item.furnished as keyof typeof PropertyFurnished) ||
      PropertyFurnished.unfurnished,
    price: item.price || 0,
    floor: item.floor || 0,
    rooms: item.rooms || { bedRooms: 0, bathRooms: 0 },
    area: item.area || "",
    category: item.category || "",
    agency: item.agency?.id || "",
    description: item.description || "",
    address: item.address || { street: "", city: "", country: "" },
    location: "",
    videoURL: "",
    imageUrls: item.imageUrls || [],
    images: [],
    features: item.features || [],
  };
};
