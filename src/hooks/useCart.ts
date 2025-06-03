import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addToCart,
  getCartItems,
  removeCartItem,
  updateCartItem,
} from "@/services/cart-service";
import { useAuthStore } from "@/stores/authStore";
import { CartResponse, CartItem } from "@/types/cart.type";

const calculateHours = (startDate?: string, endDate?: string) => {
  if (!startDate || !endDate) return undefined;
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  const hours = Math.floor((end - start) / (1000 * 60 * 60));
  return Math.max(100, hours);
};

const calculateTotalPrice = (
  unitPrice: number,
  quantity: number,
  startDate?: string,
  endDate?: string
) => {
  const hours = calculateHours(startDate, endDate);
  if (hours === undefined) unitPrice * quantity;
  return (unitPrice * quantity * hours!) / 100;
};

//***=== get all Cart items ===***

export const useCartItems = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ["cart"],
    queryFn: getCartItems,
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });
};

type AddToCartInput = {
  machineryId: string;
  quantity: number;
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onMutate: async (newItem: AddToCartInput) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData<CartResponse>(["cart"]);

      // We'll let the server handle the actual update
      return { previousCart };
    },
    onError: (_err, _newItem, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCartItem,
    onMutate: async (updatedItem) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData<CartResponse>(["cart"]);

      queryClient.setQueryData<CartResponse>(["cart"], (old) => {
        if (!old?.data) return old;

        const updatedItems = old.data.items.map((item) =>
          item.id === updatedItem.itemId
            ? {
                ...item,
                quantity: updatedItem.quantity,
                startDate: updatedItem.startDate,
                endDate: updatedItem.endDate,
                totalPrice: calculateTotalPrice(
                  parseFloat(item.machinery.price),
                  updatedItem.quantity,
                  updatedItem.startDate,
                  updatedItem.endDate
                ),
              }
            : item
        );

        return {
          ...old,
          data: {
            ...old.data,
            items: updatedItems,
            subtotal: updatedItems.reduce(
              (sum, item) => sum + item.totalPrice,
              0
            ),
            total: updatedItems.reduce((sum, item) => sum + item.totalPrice, 0),
          },
        };
      });

      return { previousCart };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCartItem,

    onMutate: async (itemId) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });
      const previousCart = queryClient.getQueryData<CartResponse>(["cart"]);

      queryClient.setQueryData<CartResponse>(["cart"], (old) => {
        if (!old?.data) return old;
        const filtered = old.data.items.filter((item) => item.id !== itemId);
        return {
          ...old,
          data: {
            ...old.data,
            items: filtered,
            subtotal: filtered.reduce((sum, item) => sum + item.totalPrice, 0),
            total: filtered.reduce((sum, item) => sum + item.totalPrice, 0),
          },
        };
      });

      return { previousCart };
    },

    onError: (_err, _itemId, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};
