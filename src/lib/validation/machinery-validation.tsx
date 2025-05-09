import * as yup from "yup";
import { MachineryItem } from "@/types/machinery.interface";

export const machineryValidationSchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  description: yup.string().required("Description is required"),
  category: yup.string().required("Category is required"),
  brand: yup.string().required("Brand is required"),
  model: yup.string().required("Model is required"),
  status: yup
    .string()
    .oneOf(["for_sale", "for_rent", "sold", "rented"])
    .required("Status is required"),
  year: yup
    .number()
    .required("Year is required")
    .min(1900)
    .max(new Date().getFullYear()),
  price: yup
    .number()
    .required("Price is required")
    .min(0, "Price must be positive"),
  rentPrice: yup
    .number()
    .required("Rent price is required")
    .min(0, "Rent price must be positive"),
  locatedAt: yup.string().required("Location is required"),
  agent: yup.object().shape({
    name: yup.string().required("Agent name is required"),
    phone: yup.string().required("Agent phone is required"),
    email: yup
      .string()
      .email("Invalid email")
      .required("Agent email is required"),
    company: yup.string().required("Company name is required"),
  }),
}) as yup.ObjectSchema<MachineryItem>;
