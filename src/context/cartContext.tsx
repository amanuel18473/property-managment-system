import { createContext } from "react";

import { CartItem } from "@/types/cart.type";
import { useCartItems } from "@/hooks/useCart";

type CartContextType = {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  isFetchingError: boolean;
  isLoadingCartItems: boolean;
  fetchCartItemsError: any;
  refetchCartItems: () => void;
  isFetchingCartItems: boolean;
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const {
    data: cartData,
    isError: isFetchingError,
    isLoading: isLoadingCartItems,
    error: fetchCartItemsError,
    refetch: refetchCartItems,
    isFetching: isFetchingCartItems,
  } = useCartItems();

  const value = {
    items: cartData?.data?.items || [],
    subtotal: cartData?.data?.subtotal || 0,
    tax: cartData?.data?.tax || 0,
    total: cartData?.data?.total || 0,
    isFetchingError,
    isLoadingCartItems,
    fetchCartItemsError,
    refetchCartItems,
    isFetchingCartItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
