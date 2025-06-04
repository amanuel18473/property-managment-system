export interface PropertyResponse {
  message: string;
  status: "success" | "error" | string;
  result: number;
  code: number;
  pagination: Pagination;
  data: Property[];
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
  id: string;
  name: string;
  type: string;
  status: "Sell" | "Rent" | "Rented" | "Sold" | string;
  furnishType: "Furnished" | "Semi-furnished" | "Unfurnished" | string;
  price: number;
  squareArea: string;
  floor: number;
  category: 
  | { id: string; name: string }
  | string 
  | null;
  location: string;
  agentId: string;
  agent?: {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
  };
  description: string;
  features: string[];
  imageUrls: Array<{
    url: string;
    publicId: string;
    _id: string;
    id: string;
  }>;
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
  mapUrl?: string;
  videoUrl?: string;
  isBookmarked?: boolean;
  isBooked?: string;
}
