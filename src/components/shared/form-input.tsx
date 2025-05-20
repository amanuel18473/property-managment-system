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
        <div className="space-y-4">
          <Label htmlFor={id}>{label}</Label>
          <Input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            className={cn(
              "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-primary-600 focus-visible:ring-opacity-75",
              error
                ? "border-red-300  placeholder-red-400 focus-visible:ring-red-500"
                : "",
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;
