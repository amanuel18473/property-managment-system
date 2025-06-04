export type TransactionDetails = {
  _id: string;
  transactionNumber: string;
  amount: number;
  bank: string;
  status: string;
  order: string;
  user: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type Order = {
  _id: string;
  orderNumber: string;
  status: string;
  subtotal: number;
  tax: number;
  total: number;
  user: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type UserOrdersResponse = {
  success: boolean;
  message: string;
  data: {
    order: Order;
    transaction: TransactionDetails;
  };
};
