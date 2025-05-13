import * as yup from "yup";

export const activationValidationSchema = yup.object({
  activationCode: yup
    .string()
    .required("Activation code is required")
    .length(6, "Activation code must be 6 characters"),
});

export type ActivationObject = yup.InferType<typeof activationValidationSchema>;
