import { z } from "zod";

export const propertySchema = z.object({
  name: z.string().min(1, "Name is required"),
  status: z.enum(["sell", "rent"]),
  furnished: z.string().min(1, "Furnished status is required"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  area: z.string().min(1, "Area is required"),
  floor: z.coerce.number().min(0, "Floor must be a non-negative number"),
  rooms: z.object({
    bedRooms: z.coerce.number().min(0, "Bedrooms must be a non-negative number"),
    bathRooms: z.coerce.number().min(0, "Bathrooms must be a non-negative number"),
  }),
  address: z.object({
    street: z.string().min(1, "Street is required"),
    city: z.string().min(1, "City is required"),
    country: z.string().min(1, "Country is required"),
  }),
  location: z.string().url("Invalid URL format").optional(),
  category: z.string().min(1, "Category is required"),
  agency: z.string().min(1, "Agency is required"),
  description: z.string().min(1, "Description is required"),
  videoURL: z.string().url("Invalid URL format").optional(),
  images: z.preprocess(
    (val) => (typeof val === "string" ? val.split(",").map((s) => s.trim()) : val),
    z.array(z.string().url("Invalid image URL")).min(1, "At least one image is required")
  ),
  features: z.preprocess(
    (val) => (typeof val === "string" ? val.split(",").map((s) => s.trim()) : val),
    z.array(z.string().min(1, "Feature cannot be empty")).min(1, "At least one feature is required")
  ),
});