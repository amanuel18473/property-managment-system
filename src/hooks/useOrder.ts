import axiosInstance from "@/lib/axios-instance";
import { UserOrdersSummaryResponse } from "@/types/order.type";
import { UserOrdersResponse } from "@/types/transaction.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAllOrdersList = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async () => {
      const response = await axiosInstance.get("/orders");
      return response.data;
    },
  });
};

export const useUserOrdersSummary = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: async (): Promise<UserOrdersSummaryResponse> => {
      const response = await axiosInstance.get("/user-orders-summary");
      return response.data;
    },
  });
};

export const useOrderById = (orderId: string, enabled = true) => {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: async () => {
      const response = await axiosInstance.get(
        "/order-items-detail/" + orderId
      );

      return response.data;
    },
    enabled: enabled,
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
