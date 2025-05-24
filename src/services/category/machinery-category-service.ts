import {
  Category,
  CategoryResponse,
  CreateCategoryInput,
  UpdateCategoryInput,
} from "@/types/category.type";
// import { axiosMachineryInstance } from "../machinery-service";
import axios from "axios";

export const axiosMachineryInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_MACHINERY,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const getAllCategories = async (): Promise<CategoryResponse> => {
  const res = await axiosMachineryInstance.get("/machinery/categories");
  console.log("getAllCategories", res);
  // const res = await axios.get(
  //   `${process.env.NEXT_PUBLIC_API_MACHINERY}/machinery/categories`
  // );
  return res.data;
};

export const getCategoryById = async (id: string): Promise<Category> => {
  const res = await axiosMachineryInstance.get(`/machinery/categories/${id}`);
  return res.data.data;
};

export const createCategory = async (
  payload: CreateCategoryInput
): Promise<Category> => {
  const res = await axiosMachineryInstance.post(
    "/machinery/categories",
    payload
  );
  return res.data.data;
};

export const updateCategory = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateCategoryInput;
}): Promise<Category> => {
  const res = await axiosMachineryInstance.patch(
    `/machinery/categories/${id}`,
    payload
  );
  return res.data.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  await axiosMachineryInstance.delete(`/machinery/categories/${id}`);
};
