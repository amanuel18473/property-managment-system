import { z } from "zod";
import { Property } from "@/types/property.type";
import { ETHIOPIAN_CITIES } from "@/lib/constants/ethiopian-cities";

// Enums
export const PropertyStatus = {
  Rent: "Rent",
  Sell: "Sell",
  Rented: "Rented",
  Sold: "Sold",
} as const;

export const PropertyFurnished = {
  Furnished: "Furnished",
  "Semi-furnished": "Semi-furnished",
  Unfurnished: "Unfurnished",
} as const;

// Types from enums
export type PropertyStatus = typeof PropertyStatus[keyof typeof PropertyStatus];
export type PropertyFurnished = keyof typeof PropertyFurnished;

// Add this at the top of the file with other imports

// Validation Schema
export const propertySchema = z.object({
  name: z.string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  propertyStatus: z.enum(["Rent", "Sell", "Rented", "Sold"]),
  furnishType: z.nativeEnum(PropertyFurnished),
  price: z
    .number({ invalid_type_error: "Price must be a number" })
    .min(0, "Price must be at least 0"),
  floor: z
    .number({ invalid_type_error: "Floor must be a number" })
    .min(0, "Floor must be at least 0"),
  squareArea: z.string().min(1, "Area is required"),
  category: z.string().min(1, "Category is required"),
  agentId: z.string().min(1, "Agent is required"),

  rooms: z.object({
    bedRooms: z
      .number({ invalid_type_error: "Bedrooms must be a number" })
      .min(0, "Bedrooms must be at least 0")
      .nullable()
      .optional(),
    bathRooms: z
      .number({ invalid_type_error: "Bathrooms must be a number" })
      .min(0, "Bathrooms must be at least 0")
      .nullable()
      .optional(),
  }).optional(),

  address: z.object({
    street: z.string()
      .min(1, "Street is required")
      .max(100, "Street must be less than 100 characters"),
    city: z.string().min(1, "City is required"),
    country: z.string().min(1, "Country is required"),
  }),

  mapUrl: z.string().optional(),
  videoUrl: z.string().url("Invalid video URL").optional().or(z.literal("")),
  description: z.string().optional(),
  images: z.array(z.instanceof(File)).optional(),
  imageUrls: z.array(z.object({
    url: z.string(),
    publicId: z.string(),
    _id: z.string(),
    id: z.string()
  })).optional(),
  features: z.array(z.string()).optional(),
}).refine(
  (data) => {
    // Check if the property name and address combination already exists
    // This will be handled by the server, but we can add client-side validation here
    return true; // Always return true for client-side validation
  },
  {
    message: "A property with this name and address already exists",
    path: ["name"], // This will show the error on the name field
  }
);

export type PropertyFormData = z.infer<typeof propertySchema>;

export const transformInitialData = (item: Property): PropertyFormData => {
  return {
    name: item.name || "",
    propertyStatus: item.propertyStatus as keyof typeof PropertyStatus || PropertyStatus.Sell,
    furnishType:
      (item.furnishType as keyof typeof PropertyFurnished) ||
      PropertyFurnished.Unfurnished,
    price: item.price || 0,
    floor: item.floor || 0,
    rooms: item.rooms || { bedRooms: 0, bathRooms: 0 },
    squareArea: item.squareArea || "",
    category: typeof item.category === 'string' ? item.category : item.category?.name || "",
    agentId: item.agentId || "",
    description: item.description || "",
    address: {
      street: item.address?.street || "",
      city: item.address?.city || "",
      country: "Ethiopia", // Always set to Ethiopia
    },
    mapUrl: item.mapUrl || "",
    videoUrl: item.videoUrl || "",
    images: [],
    imageUrls: [],
    features: item.features || [],
  };
};
