export type MachineryResponse = {
  message: string;
  status: "success" | "error" | string;
  code: number;
  pagination?: Pagination;
  data: MachineryItem[];
};

export type MachineryResponseById = {
  message: string;
  status: string;
  code: number;
  data: MachineryItem;
};

export type MachineryItem = {
  batch: {
    isBatched: boolean;
    serialNumber: string;
  };
  manufacturer: {
    name: string;
    company: string;
    year: string;
  };
  specification: {
    fullType: string;
    enginePower: string;
    engineType: string;
  };
  _id: string;
  id: string;
  name: string;
  price: string;
  quantity: number;
  model: string;
  brand: string;
  description: string;
  condition: string;
  videoUrl: string;
  imageUrls: string[];
  availabilityType: string;
  status: string;
  location: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  category: string;
  subCategory: string;
};

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type Batch = {
  isBatched: boolean;
  serialNumber: string;
};
