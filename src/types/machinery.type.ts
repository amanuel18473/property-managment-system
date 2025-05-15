export type MachineryResponse = {
  message: string;
  status: "success" | "error" | string;
  code: number;
  pagination: Pagination;
  data: MachineryItem[];
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type MachineryItem = {
  id: string;
  _id: string;
  name: string;
  price: string;
  quantity: number;
  model: string;
  brand: string;
  description: string;
  condition: "New" | "Used" | string;
  videoUrl: string;
  imageUrls: string[];
  availabilityType: "Rent" | "Buy" | "Rented" | string;
  status: "Active" | "Inactive" | string;
  location: string;
  category: string;
  subCategory: string;
  batch: Batch;
  createdAt: string;
  updatedAt: string;
};

export type Batch = {
  isBatched: boolean;
  serialNumber: string;
};
