import { z } from "zod";
import { Property } from "@/types/property.type";

// Enums
export const PropertyStatus = {
  rent: "rent",
  buy: "sell",
} as const;

export const PropertyFurnished = {
  furnished: "furnished",
  semiFurnished: "semi-furnished",
  unfurnished: "unfurnished",
} as const;

// Types from enums
export type PropertyStatus = keyof typeof PropertyStatus;
export type PropertyFurnished = keyof typeof PropertyFurnished;

// Validation Schema
export const propertySchema = z.object({
  name: z.string().min(1, "Name is required"),
  status: z.enum(["rent", "sell"], {
    errorMap: () => ({ message: "Status is required" }),
  }),
  furnished: z.enum(["furnished", "semi-furnished", "unfurnished"], {
    errorMap: () => ({ message: "Furnishing status is required" }),
  }),
  description: z.string().optional(),
  price: z
    .number({ invalid_type_error: "Price must be a number" })
    .min(0, "Price must be at least 0"),
  floor: z
    .number({ invalid_type_error: "Floor must be a number" })
    .min(0, "Floor must be at least 0"),
  area: z.string().min(1, "Area is required"),
  category: z.string().min(1, "Category is required"),
  agency: z.string().optional(),

  rooms: z.object({
    bedRooms: z
      .number({ invalid_type_error: "Bedrooms must be a number" })
      .min(0, "Bedrooms must be at least 0"),
    bathRooms: z
      .number({ invalid_type_error: "Bathrooms must be a number" })
      .min(0, "Bathrooms must be at least 0"),
  }),

  address: z.object({
    street: z.string().min(1, "Street is required"),
    city: z.string().min(1, "City is required"),
    country: z.string().min(1, "Country is required"),
  }),

  location: z.string().optional(),
  videoURL: z.string().url("Invalid video URL").optional().or(z.literal("")),
  description: z.string().optional(),
  imageUrls: z.array(z.string().url()).optional(),
  images: z.array(z.instanceof(File)).optional(),
  features: z.array(z.string()).optional(),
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
