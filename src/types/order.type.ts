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

export interface OrderItemsDetailResponse {
  success: boolean;
  message: string;
  data: OrderItem[];
}

export interface OrderItem {
  _id: string;
  machinery: Machinery;
  quantity: number;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  unitPrice: number;
  totalPrice: number;
}

export interface Machinery {
  _id: string;
  name: string;
  quantity: number;
  imageUrls: ImageUrl[];
  availabilityType: "Rent" | "Sale" | string; // extend this if more types exist
}

export interface ImageUrl {
  url: string;
  publicId: string;
  _id: string;
}
