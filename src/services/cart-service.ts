import axiosInstance from "@/lib/axios-instance";
import { CartResponse } from "@/types/cart.type";

export async function getCartItems(): Promise<CartResponse> {
  const response = await axiosInstance.get<CartResponse>("/cart");
  return response.data;
}

export async function addToCart({
  machineryId,
  quantity,
}: {
  machineryId: string;
  quantity: number;
}) {
  const response = await axiosInstance.post("/cart", {
    machinery: machineryId,
    quantity,
  });

  return response.data;
}

export async function updateCartItem({
  itemId,
  quantity,
  startDate,
  endDate,
}: {
  itemId: string;
  quantity: number;
  startDate?: string;
  endDate?: string;
}) {
  const response = await axiosInstance.put(
    `/cart/${itemId}`,
    startDate && endDate
      ? {
          quantity,
          startDate,
          endDate,
        }
      : {
          quantity,
        },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return response.data;
}

export async function removeCartItem(itemId: string): Promise<CartResponse> {
  const response = await axiosInstance.delete<CartResponse>(`/cart/${itemId}`);

  return response.data;
}
