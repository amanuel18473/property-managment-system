import { create } from "zustand";
import { CartItem } from "@/types/cart.type";

interface CartState {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  isLoading: boolean;
  isError: boolean;
  error: any;
  setCartData: (data: {
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
  }) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: any) => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0,
  isLoading: false,
  isError: false,
  error: null,

  setCartData: ({ items, subtotal, tax, total }) =>
    set({
      items,
      subtotal,
      tax,
      total,
      isLoading: false,
      isError: false,
      error: null,
    }),

  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ isError: true, error, isLoading: false }),
}));
