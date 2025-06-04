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

export type Pagination = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type MachineryItem = {
  _id: string;
  id: string;
  name: string;
  price: string;
  quantity: number;
  model?: string;
  brand?: string;
  description: string;

  batch: Batch;

  manufacturer: Manufacturer;

  condition: Condition;

  specification?: Specification;

  videoUrl?: string;
  imageUrls:
    | {
        url: string;
        publicId: string;
        id?: string;
        _id?: string;
      }[]
    | [];
  mapUrl?: string;

  availabilityType: AvailabilityType;
  status: Status;

  agent?: {
    fullName: string;
    id: string;
    phoneNumber: string;
    email: string;
    avatar: {
      url: string;
      publicId: string;
    };
  };
  category: {
    id: string;
    name: string;
    _id: string;
  };
  subcategory: {
    id: string;
    name: string;
    _id: string;
  };

  isBookmarked: boolean;
  isAddedToCart: boolean;

  features: string[];

  address: Address;
  createdAt: string;
  updatedAt: string;
};

type Specification = {
  fuelType?: string;
  enginePower?: string;
  engineType?: string;
};

type Manufacturer = {
  name: string;
  company: string;
  year: string;
};

type Address = {
  country?: string;
  city: string;
  street?: string;
};

type Batch = {
  isBatched: boolean;
  serialNumber: string;
};

export enum Condition {
  New = "New",
  Used = "Used",
}

export enum AvailabilityType {
  Rent = "Rent",
  Buy = "Buy",
  Rented = "Rented",
  Sold = "Sold",
}

export enum Status {
  Active = "Active",
  Inactive = "Inactive",
  Maintenance = "Maintenance",
}

export type CartMachinery = Pick<
  MachineryItem,
  | "_id"
  | "id"
  | "name"
  | "price"
  | "quantity"
  | "model"
  | "brand"
  | "condition"
  | "imageUrls"
  | "availabilityType"
  | "address"
>;
