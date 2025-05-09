import * as yup from "yup";

export const propertySchema = yup.object().shape({
  title: yup.string().required("Title is required"),
  price: yup.string().required("Price is required"),
  address: yup.string().required("Address is required"),
  city: yup.string().required("City is required"),
  description: yup.string().required("Description is required"),
  area: yup.string().required("Area is required"),
  status: yup.string().oneOf(["Buy", "Rent"]).required("Status is required"),
  agent: yup.object().shape({
    name: yup.string().required("Agent name is required"),
    phone: yup.string().required("Agent phone is required"),
    email: yup
      .string()
      .email("Invalid email")
      .required("Agent email is required"),
    company: yup.string().required("Agent company is required"),
  }),
});
