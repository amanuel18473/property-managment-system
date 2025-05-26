export interface PropertyResponse {
  message: string;
  status: "success" | "error" | string;
  result: number;
  code: number;
  // pagination?: Pagination;
  doc: Property[];
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface Property {
  _id: string;
  id: string;
  name: string;
  status: "sell" | "rent" | "rented" | "sold" | string;
  furnished: "semi-furnished" | "furnished" | "unfurnished" | string;
  price: number;
  area: string;
  floor: number;
  category: string | null;
  agency: {
    id: string;
    name: string;
    contact: {
      phone: string;
      email: string;
    };
  };
  description: string;
  features: string[];
  imageUrls: string[];
  createdAt: string;
  updatedAt: string;
  rooms?: {
    bedRooms: number;
    bathRooms: number;
  };
  address?: {
    street: string;
    city: string;
    country: string;
  };
}
