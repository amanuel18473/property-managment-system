import { AvailabilityType, Condition, Status } from "@/types/machinery.type";
import * as yup from "yup";

export const machineryValidationSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .min(2, "Name must be at least 2 characters"),
  brand: yup
    .string()
    .trim()
    .required("Brand is required")
    .min(2, "Brand must be at least 2 characters"),
  model: yup
    .string()
    .trim()
    .required("Model is required")
    .min(1, "Model must be at least 1 character"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .min(0, "Price must be a positive number")
    .required("Price is required"),
  quantity: yup
    .number()
    .typeError("Quantity must be a number")
    .min(1, "At least one item is required")
    .integer("Quantity must be an integer")
    .required("Quantity is required"),
  condition: yup
    .string()
    .oneOf(Object.values(Condition), "Invalid condition")
    .required("Condition is required"),
  videoUrl: yup.string().url().nullable().notRequired(),
  imageUrls: yup
    .array()
    .of(yup.string().url("Each image must be a valid URL").required())
    .min(1, "At least one image is required")
    .required("Images are required"),
  description: yup
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters")
    .optional(),
  availabilityType: yup
    .string()
    .oneOf(Object.values(AvailabilityType), "Invalid availability type")
    .required("Availability type is required"),
  status: yup
    .string()
    .oneOf(Object.values(Status), "Invalid status")
    .required("Status is required"),
  location: yup
    .string()
    .trim()
    .required("Location is required")
    .min(2, "Location must be at least 2 characters"),
  category: yup
    .string()
    .trim()
    .required("Category is required")
    .min(2, "Category must be at least 2 characters"),
  subCategory: yup
    .string()
    .trim()
    .required("Sub-category is required")
    .min(2, "Sub-category must be at least 2 characters"),
  batch: yup
    .object({
      isBatched: yup.boolean().required("Batch flag is required"),
      serialNumber: yup.string().when("isBatched", {
        is: true,
        then: (schema) =>
          schema
            .trim()
            .required("Serial number is required when batched")
            .min(1, "Serial number cannot be empty"),
        otherwise: (schema) => schema.optional(),
      }),
    })
    .required("Batch information is required"),
  manufacturer: yup
    .object({
      name: yup
        .string()
        .trim()
        .required("Manufacturer name is required")
        .min(2, "Manufacturer name must be at least 2 characters"),
      company: yup
        .string()
        .trim()
        .required("Manufacturer company is required")
        .min(2, "Company name must be at least 2 characters"),
      year: yup
        .string()
        .matches(/^\d{4}$/, "Year must be a 4-digit number")
        .required("Manufacturing year is required"),
    })
    .required("Manufacturer information is required"),
  specification: yup
    .object({
      fullType: yup.string().trim().optional(),
      enginePower: yup.string().trim().optional(),
      engineType: yup.string().trim().optional(),
    })
    .test(
      "at-least-one-spec",
      "At least one specification field must be provided",
      (value) => !!value.fullType || !!value.enginePower || !!value.engineType
    ),
});
