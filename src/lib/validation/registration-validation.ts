import * as yup from "yup";

export interface RegistrationObject {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const registrationValidationSchema: yup.ObjectSchema<RegistrationObject> =
  yup.object().shape({
    firstName: yup
      .string()
      .required("First Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be at most 20 characters"),
    lastName: yup
      .string()
      .required("Last Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be at most 20 characters"),
    phone: yup
      .string()
      .required("Phone Number is required")
      .matches(/^[0-9]{10,15}$/, "Please enter a valid phone number"),
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      )
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .label("confirm password")
      .required("Confirm Password is required")
      .oneOf([yup.ref("password")], "Passwords must match"),
  });
