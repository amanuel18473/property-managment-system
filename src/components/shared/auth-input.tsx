import { Label } from "@radix-ui/react-label";
import { LucideIcon } from "lucide-react";
import React, { forwardRef } from "react";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  Icon: LucideIcon;
  SuffixIcon?: React.ReactNode;
  placeholder: string;
  error?: string;
}

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  (
    { Icon, SuffixIcon, placeholder, id, type, error, className, ...props },
    ref
  ) => {
    return (
      <div>
        <div className="space-y-1.5">
          <div className="relative">
            <Label htmlFor={id} className="sr-only">
              {placeholder}
            </Label>
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Icon
                className={cn(
                  "h-5 w-5",
                  error ? "text-red-400" : "text-gray-400"
                )}
              />
            </div>
            <Input
              ref={ref}
              id={id}
              type={type}
              placeholder={placeholder}
              className={cn(
                "px-10 py-6",
                error
                  ? "border-red-300 bg-red-50 placeholder-red-400 focus-visible:ring-red-500"
                  : "bg-gray-50 border-gray-200",
                className
              )}
              {...props}
            />
            {SuffixIcon && (
              <div className="absolute inset-y-0 right-3 flex items-center text-gray-600">
                {SuffixIcon}
              </div>
            )}
          </div>
        </div>
        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      </div>
    );
  }
);

AuthInput.displayName = "AuthInput";

export default AuthInput;
