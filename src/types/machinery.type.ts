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
  price: number;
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

export enum Condition {
  New = "New",
  Used = "Used",
  Refurbished = "Refurbished",
}

export enum AvailabilityType {
  Buy = "Buy",
  Rent = "Rent",
}

export enum Status {
  Buy = "Buy",
  Rent = "Rent",
  Sold = "Sold",
  Rented = "Rented",
}

export type CreateMachineryItem = {
  name: string; // Machinery item name
  brand: string; // Brand of the machinery
  model: string; // Model identifier
  price: number; // Price for buying or renting
  quantity: number; // Number of units available
  condition: Condition; // Condition of the machinery
  videoUrl?: string; // Optional video URL showcasing the machinery
  imageUrls: string[]; // Array of image URLs (at least one required)
  description?: string; // Optional description of the machinery
  availabilityType: AvailabilityType; // Whether available for buy or rent
  status: Status; // Current status of the item
  location: string; // Physical location of the machinery
  category: string; // Main category (e.g., Construction, Agriculture)
  subCategory: string; // Sub-category (e.g., Excavator, Tractor)
  batch: {
    isBatched: boolean; // Indicates if item is part of a batch
    serialNumber?: string; // Serial number, required if isBatched is true
  };
  manufacturer: {
    name: string; // Manufacturer's name
    company: string; // Manufacturer's company name
    year: string; // Manufacturing year (4-digit)
  };
  specification: {
    fullType?: string; // Full type/model specification
    enginePower?: string; // Engine power details
    engineType?: string; // Engine type (e.g., Diesel, Electric)
  };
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
