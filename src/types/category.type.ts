export type SubCategory = {
  id: string;
  _id: string;
  name: string;
};

export type Category = {
  id: string;
  _id: string;
  name: string;
  subCategories: SubCategory[];
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type CategoryResponse = {
  message: string;
  status: string;
  code: number;
  data: Category[];
};

export interface CreateSubCategoryInput {
  name: string;
}

export interface CreateCategoryInput {
  name: string;
  subCategories?: CreateSubCategoryInput[];
}

export interface UpdateCategoryInput {
  name?: string;
  subCategories?: CreateSubCategoryInput[];
}
