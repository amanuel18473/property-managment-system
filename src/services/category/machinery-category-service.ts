import axiosInstance from "@/lib/axios-instance";
import {
  Category,
  CategoryResponse,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/types/category.type";

export const getAllCategories = async (): Promise<CategoryResponse> => {
  const res = await axiosInstance.get("/categories", {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    params: {
      type: "Machinery",
    },
  });

  return res.data;
};

export const getCategoryById = async (id: string): Promise<Category> => {
  const res = await axiosInstance.get(`/categories/${id}`);
  return res.data.data;
};

export const createCategory = async (
  data: CreateCategoryInput
): Promise<Category> => {
  const res = await axiosInstance.post("/categories", data);
  return res.data.data;
};

export const updateCategory = async ({
  id,
  data,
}: {
  id: string;
  data: UpdateCategoryInput;
}): Promise<Category> => {
  const res = await axiosInstance.patch(`/machinery/categories/${id}`, data);
  return res.data.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/categories/${id}`);
};
