import axiosInstance from "@/lib/axios-instance";
import { UserOrdersResponse } from "@/types/transaction.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useOrdersList = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const response = await axiosInstance.get("/orders");
      return response.data.data;
    },
  });
};

export const useOrderById = (orderId: string) => {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: async () => {
      const response = await axiosInstance.get(`/order/${orderId}`);
      return response.data.data;
    },
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  const res = useMutation({
    mutationFn: async (data: {
      bank: string;
      transactionId: string;
    }): Promise<UserOrdersResponse> => {
      console.log("order data", data);
      const response = await axiosInstance.post("/order", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
  console.log("order response", res);
  return res;
};

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      orderId,
      action,
    }: {
      orderId: string;
      action: string;
    }) => {
      const response = await axiosInstance.put(`/order/${orderId}`, {
        action,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId: string) => axiosInstance.delete(`/order/${orderId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
