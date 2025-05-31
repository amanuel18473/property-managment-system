import { CartMachinery } from "./machinery.type";

export type CartResponse = {
  success: boolean;
  message: string;
  data: Cart;
};

export type Cart = {
  _id: string;
  id: string;
  user: string;
  __v: number;
  createdAt: string;
  updatedAt: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
};

export type CartItem = {
  _id: string;
  id: string;
  machinery: CartMachinery;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  startDate?: string;
  endDate?: string;
};
