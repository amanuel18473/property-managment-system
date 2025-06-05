export type UserOrdersSummaryResponse = {
  success: boolean;
  message: string;
  data: OrderSummary[];
};

export type OrderSummary = {
  _id: string;
  status: string;
  subtotal: number;
  tax: number;
  total: number;
  transactionId: string;
  createdAt: string;
  verifiedAt: string;
  bankDetail: BankDetail;
};

export type BankDetail = {
  name: string;
  accountNumber: number;
};
