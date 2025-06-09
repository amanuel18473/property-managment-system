export interface PropertyResponse {
  success: boolean;
  message: string;
  data: Property[];
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface Property {
  _id: string;
  id: string;
  name: string;
  propertyStatus: "Rent" | "Sell" | "Rented" | "Sold";
  furnishType: "Furnished" | "Semi-furnished" | "Unfurnished";
  price: number;
  floor: number;
  rooms: {
    bedRooms: number | null;
    bathRooms: number | null;
  };
  squareArea: string;
  category: {
    _id: string;
    name: string;
    id: string;
  };
  agent: {
    _id: string;
    fullName: string;
    email: string;
  };
  agentId?: string;
  description: string;
  features: string[];
  imageUrls: Array<{
    url: string;
    publicId: string;
    _id: string;
    id: string;
  }>;
  address: {
    street: string;
    city: string;
    country: string;
  };
  mapUrl?: string;
  videoUrl?: string;
  createdAt: string;
  updatedAt: string;
  bookingStatus: {
    status: string;
    startDate: string;
    endDate: string;
    bookerStatus: {
      startDate: string;
      endDate: string;
    };
  };
  isBookmarked: boolean;
}
