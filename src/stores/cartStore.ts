import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Cart } from "@/types/cart.type";

interface CartState {
  cartId: string | null;
  items: CartItem[];
  subtotal: number;
  total: number;
  tax: number;

  // Setters
  setCart: (cart: Cart) => void;
  setItems: (items: CartItem[]) => void;
  addItem: (item: CartItem) => void;
  removeItem: (itemId: string) => void;
  updateItem: (itemId: string, data: Partial<CartItem>) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartId: null,
      items: [],
      subtotal: 0,
      total: 0,
      tax: 0,

      setCart: (cart) =>
        set({
          cartId: cart._id,
          items: cart.items,
          subtotal: cart.subtotal,
          total: cart.total,
          tax: cart.tax,
        }),

      setItems: (items) => set({ items }),

      addItem: (item) => {
        const existing = get().items.find(
          (i) => i.machinery._id === item.machinery._id
        );
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.machinery._id === item.machinery._id
                ? {
                    ...i,
                    quantity: i.quantity + item.quantity,
                    totalPrice: i.totalPrice + item.totalPrice,
                  }
                : i
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },

      updateItem: (itemId, data) =>
        set({
          items: get().items.map((item) =>
            item._id === itemId ? { ...item, ...data } : item
          ),
        }),

      removeItem: (itemId) =>
        set({
          items: get().items.filter((item) => item._id !== itemId),
        }),

      clearCart: () =>
        set({
          cartId: null,
          items: [],
          subtotal: 0,
          total: 0,
          tax: 0,
        }),
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({
        cartId: state.cartId,
        items: state.items,
        subtotal: state.subtotal,
        total: state.total,
        tax: state.tax,
      }),
    }
  )
);
