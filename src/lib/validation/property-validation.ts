import * as yup from "yup";

export const propertySchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  price: yup.number().typeError("Price must be a number").required("Price is required"),
  address: yup.object().shape({
    street: yup.string().required("Street is required"),
    city: yup.string().required("City is required"),
    country: yup.string().required("Country is required"),
  }),
  description: yup.string().required("Description is required"),
  area: yup.string().required("Area is required"),
  status: yup.string().oneOf(["Buy", "Rent"]).required("Status is required"),
  agency: yup.object().shape({
    id: yup.string(),
    name: yup.string(),
    contact: yup.object().shape({
      phone: yup.string().required("Agent phone is required"),
      email: yup.string().email("Invalid email").required("Agent email is required"),
    }),
  }),
  rooms: yup.object().shape({
    bedRooms: yup.number().required("Bedrooms required"),
    bathRooms: yup.number().required("Bathrooms required"),
  }),
  additionalFeatures: yup.array().of(yup.string()),
  location: yup.string(),
  images: yup.array().of(yup.string()),
  furnished: yup.string(),
  floor: yup.number(),
  duration: yup.object().shape({
    startDate: yup.string(),
    endDate: yup.string(),
  }),
  category: yup.object().shape({
    id: yup.string().required("Category is required"),
    name: yup.string(),
  }),
});