import React, { forwardRef } from "react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import { Label } from "@radix-ui/react-label";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  placeholder: string;
  error?: string;
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ label, placeholder, id, type, error, className, ...props }, ref) => {
    return (
      <div className="space-y-1">
        <div className="space-y-2">
          <Label
            htmlFor={id}
            className={cn(
              "text-gray-700 dark:text-gray-200 text-sm font-medium"
            )}
          >
            {label}
          </Label>
          <Input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            className={cn(
              "bg-white dark:bg-stone-900 text-gray-900 dark:text-gray-100",
              "placeholder-gray-400 dark:placeholder-gray-500",
              "border-gray-300 dark:border-gray-700",
              "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-primary-600 dark:focus-visible:ring-primary-500",
              error
                ? "border-red-300 dark:border-red-500 placeholder-red-400 dark:placeholder-red-500 focus-visible:ring-red-500 dark:focus-visible:ring-red-400"
                : "",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
