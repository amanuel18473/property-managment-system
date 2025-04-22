import * as yup from "yup";

export interface LoginObject {
  email: string;
  password: string;
}

export const loginValidationSchema: yup.ObjectSchema<LoginObject> = yup
  .object()
  .shape({
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: yup.string().required("Password is required"),
  });
