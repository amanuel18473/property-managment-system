"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateAgent } from "@/hooks/agents/useAgents";
import { toast } from "sonner";

const agentSchema = z.object({
  fullName: z.string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.string()
    .email("Invalid email address")
    .min(1, "Email is required"),
  phoneNumber: z.string()
    .min(10, "Phone number must be at least 10 digits")
    .max(15, "Phone number must be less than 15 digits")
    .refine((val) => /^[0-9+\-\s()]*$/.test(val), "Phone number can only contain numbers, +, -, (, ), and spaces"),
});

type AgentFormData = z.infer<typeof agentSchema>;

interface CreateAgentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateAgentDialog({ open, onOpenChange }: CreateAgentDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createAgent = useCreateAgent();

  const form = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (data: AgentFormData) => {
    try {
      setIsSubmitting(true);
      console.log('Starting agent creation with data:', data);
      
      // Validate that all fields are filled
      if (!data.fullName.trim() || !data.email.trim() || !data.phoneNumber.trim()) {
        console.log('Validation failed: Empty fields detected');
        toast.error("Please fill in all required fields");
        return;
      }

      const agentData = {
        fullName: data.fullName.trim(),
        email: data.email.trim().toLowerCase(),
        phoneNumber: data.phoneNumber.trim(),
        role: "agent" as const,
        password: "agent123" // Default password
      };
      
      console.log('Submitting agent data:', agentData);
      const response = await createAgent.mutateAsync(agentData);
      console.log('Agent created successfully:', response);
      
      form.reset();
      onOpenChange(false);
      toast.success("Agent created successfully");
    } catch (error: any) {
      console.error('Error creating agent:', error);
      // Handle email exists error
      if (error.message === "EMAIL_EXISTS") {
        console.log('Email already exists error detected');
        // Clear the email field
        form.setValue("email", "");
        
        // Set error on the email field
        form.setError("email", {
          type: "manual",
          message: "This email is already registered"
        });
        
        // Focus the email input
        const emailInput = document.getElementById("email");
        if (emailInput) {
          emailInput.focus();
        }

        // Show error toast with retry suggestion
        toast.error("This email is already registered. Please try a different email address.", {
          duration: 5000,
          action: {
            label: "Clear",
            onClick: () => {
              form.setValue("email", "");
              form.clearErrors("email");
            }
          }
        });
        return;
      }

      // Handle other errors
      console.error('Unexpected error:', error.message);
      toast.error(error.message || "Failed to create agent");
    } finally {
      setIsSubmitting(false);
      console.log('Agent creation process completed');
    }
  };

  const handleClose = () => {
    form.reset();
    form.clearErrors(); // Clear any existing errors when closing
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Agent</DialogTitle>
          <DialogDescription>
            Add a new agent to the system. The default password will be "agent123".
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="fullName"
              placeholder="Enter full name"
              {...form.register("fullName")}
              disabled={isSubmitting}
              aria-required="true"
            />
            {form.formState.errors.fullName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.fullName.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email address"
              {...form.register("email")}
              disabled={isSubmitting}
              aria-required="true"
            />
            {form.formState.errors.email && (
              <p className="text-sm text-destructive">
                {form.formState.errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phoneNumber">
              Phone Number <span className="text-destructive">*</span>
            </Label>
            <Input
              id="phoneNumber"
              placeholder="Enter phone number"
              {...form.register("phoneNumber")}
              disabled={isSubmitting}
              aria-required="true"
            />
            {form.formState.errors.phoneNumber && (
              <p className="text-sm text-destructive">
                {form.formState.errors.phoneNumber.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Default Password</Label>
            <Input
              value="agent123"
              disabled
              className="bg-muted"
            />
            <p className="text-sm text-muted-foreground">
              This is the default password for the new agent account.
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting || !form.formState.isValid}
            >
              {isSubmitting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Creating...
                </div>
              ) : (
                "Create Agent"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
} 