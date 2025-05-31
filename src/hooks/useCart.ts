import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { useContext } from "react";
import AuthContext from "@/context/authContext";
import {
  addToCart,
  getCartItems,
  removeCartItem,
  updateCartItem,
} from "@/services/cart-service";

//***=== get all Cart items ===***

export const useCartItems = () => {
  const { isAuthenticated } = useContext(AuthContext);

  return useQuery({
    queryKey: ["cart"],
    queryFn: getCartItems,
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addToCart,
    onMutate: async (newItem) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });

      const previousCart = queryClient.getQueryData(["cart"]);

      queryClient.setQueryData(["cart"], (old: any) => {
        if (!old) return [newItem];
        const exists = old.find(
          (item: any) => item.machineryId === newItem.machineryId
        );
        if (exists) {
          return old.map((item: any) =>
            item.machineryId === newItem.machineryId
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          );
        }
        return [...old, { ...newItem }];
      });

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
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
};

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
};
