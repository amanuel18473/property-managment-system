import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import { toast } from "sonner";

interface PaymentMethod {
  id: string;
  _id: string;
  name: string;
  accountNumber: string | number;
  createdBy: {
    _id: string;
    fullName: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface CreatePaymentMethodData {
  name: string;
  accountNumber: string;
}

interface UpdatePaymentMethodData {
  name: string;
  accountNumber: string;
}

export const useGetPaymentMethods = () => {
  return useQuery({
    queryKey: ["paymentMethods"],
    queryFn: async () => {
      const response = await axiosInstance.get("/payment-methods");
      return response.data.data as PaymentMethod[];
    },
  });
};

export const useCreatePaymentMethod = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreatePaymentMethodData) => {
      const response = await axiosInstance.post("/payment-method", data);
      console.log("___________________",response.data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paymentMethods"] });
      toast.success("Payment method created successfully");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to create payment method"
      );
    },
  });
};

export const useUpdatePaymentMethod = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdatePaymentMethodData;
    }) => {
      const response = await axiosInstance.patch(`/payment-method/${id}`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paymentMethods"] });
      toast.success("Payment method updated successfully");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to update payment method"
      );
    },
  });
};

export const useDeletePaymentMethod = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosInstance.delete(`/payment-method/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["paymentMethods"] });
      toast.success("Payment method deleted successfully");
    },
    onError: (error: any) => {
      toast.error(
        error.response?.data?.message || "Failed to delete payment method"
      );
    },
  });
};
