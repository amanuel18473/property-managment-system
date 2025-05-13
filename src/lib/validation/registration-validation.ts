import * as yup from "yup";

export interface RegistrationObject {
  fullName: string;
  // phone: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const registrationValidationSchema: yup.ObjectSchema<RegistrationObject> =
  yup.object().shape({
    fullName: yup
      .string()
      .required("Full Name is required")
      .min(3, "Full Name must be at least 3 characters")
      .max(50, "Full Name must be at most 50 characters")
      .matches(
        /^[a-zA-Z\s'-]+$/,
        "Full Name can only contain letters, spaces, apostrophes, and hyphens"
      )
      .test(
        "no-multiple-spaces",
        "Full Name cannot contain multiple consecutive spaces",
        (value) => !value || !/\s{2,}/.test(value)
      )
      .test(
        "no-leading-trailing-space",
        "Full Name cannot start or end with a space",
        (value) => !value || value === value.trim()
      ),
    // phone: yup
    //   .string()
    //   .required("Phone Number is required")
    //   .matches(/^[0-9]{10,15}$/, "Please enter a valid phone number"),
    email: yup
      .string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: yup
      .string()
      .min(8, "Password must be at least 8 characters")
      // .matches(
      //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      //   "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      // )
      .required("Password is required"),
    confirmPassword: yup
      .string()
      .label("confirm password")
      .required("Confirm Password is required")
      .oneOf([yup.ref("password")], "Passwords must match"),
  });
