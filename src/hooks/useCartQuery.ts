import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getCartItems,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} from "@/services/cart/cart-service";
import { CartData } from "@/types/cart.type";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const useCart = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();

  const cartQuery = useQuery<CartData | null>({
    queryKey: ["cart"],
    queryFn: async () => {
      if (!isAuthenticated) return null;
      const response = await getCartItems();
      return response.success ? response.data || null : null;
    },
    enabled: isAuthenticated,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const addItemMutation = useMutation({
    mutationFn: addToCart,
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries(["cart"]);
        toast.success("Item added to cart");
      } else {
        toast.error("Failed to add item", {
          description: response.message,
        });
      }
    },
    onError: (error: any) => {
      toast.error("Failed to add item", {
        description: error.message || "An error occurred",
      });
    },
  });

  const updateItemMutation = useMutation({
    mutationFn: updateCartItem,
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries(["cart"]);
        toast.success("Cart updated");
      } else {
        toast.error("Update failed", {
          description: response.message,
        });
      }
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: removeCartItem,
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries(["cart"]);
        toast.success("Item removed from cart");
      } else {
        toast.error("Removal failed", {
          description: response.message,
        });
      }
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: (response) => {
      if (response.success) {
        queryClient.setQueryData(["cart"], null);
        toast.success("Cart cleared");
      } else {
        toast.error("Clear cart failed", {
          description: response.message,
        });
      }
    },
  });

  return {
    cart: cartQuery.data,
    isLoading: cartQuery.isLoading,
    isError: cartQuery.isError,
    error: cartQuery.error,
    addItem: addItemMutation.mutateAsync,
    updateItem: updateItemMutation.mutateAsync,
    removeItem: removeItemMutation.mutateAsync,
    clearCart: clearCartMutation.mutateAsync,
    isMutating:
      addItemMutation.isLoading ||
      updateItemMutation.isLoading ||
      removeItemMutation.isLoading ||
      clearCartMutation.isLoading,
  };
};
