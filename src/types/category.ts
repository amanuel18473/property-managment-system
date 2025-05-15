export type CategoryType = "Property" | "Machinery";

export type Category = {
  _id?: string;
  id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
  type: CategoryType;

};

// export interface CategoryResponse {
//   message: string;
//   result: number;
//   categories: Category[];
// }