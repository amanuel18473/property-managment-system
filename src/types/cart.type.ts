export type CartResponse = {
  success: boolean;
  message: string;
  data: {
    _id: string;
    user: string;
    __v: number;
    items: CartItem[];
    subtotal: number;
    tax: number;
    total: number;
    id: string;
    createdAt: string;
    updatedAt: string;
  };
};

export type CartItem = {
  _id: string;
  user: string;
  __v: number;
  product: string;
  quantity: number;
  price: number;
  id: string;
  createdAt: string;
  updatedAt: string;
};
