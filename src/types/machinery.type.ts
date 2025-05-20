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
  batch: Batch;
  manufacturer: Manufacturer;
  specification: Specification;
  _id: string;
  id: string;
  name: string;
  price: number;
  quantity: number;
  model: string;
  brand: string;
  description: string;
  condition: Condition;
  videoUrl: string;
  imageUrls: string[];
  availabilityType: AvailabilityType;
  status: Status;
  location: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  category: string;
  subCategory: string;
};

type Specification = {
  feulType: string;
  enginePower: string;
  engineType: string;
};

type Manufacturer = {
  name: string;
  company: string;
  year: string;
};

type Batch = {
  isBatched: boolean;
  serialNumber: string;
};

export type MachineryItemWithIdAndImageUrls = MachineryItem & {
  id: string;
  _id: string;
  imageUrls: string[];
};

export type MachineryItemWithImageUrls = MachineryItem & {
  imageUrls: string[];
};

export type MachineryItemWithId = MachineryItem & { id: string; _id: string };

export type MachineryFormData = Omit<MachineryItem, "id" | "_id">;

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
