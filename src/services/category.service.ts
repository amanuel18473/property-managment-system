import axiosInstance from "@/lib/axios-instance";
import { Category } from "@/types/category";

export const createCategory = async (name: string, type: string) => {
  console.log("Creating category:", { name, type });
  const response = await axiosInstance.post("/categoris", { name, type });
  console.log("Category created:", response.data);
  return response.data;
};

export const getAllCategories = async (): Promise<Category[]> => {
  try {
    const response = await axiosInstance.get("/categories");
    console.log("Fetched categories@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@:", response.data);
    return response.data.doc || []; // Return an empty array if `doc` is undefined
  } catch (error) {
    console.error("Error fetching categories:", error);
    return []; // Return an empty array in case of an error
  }
};

// export const updateCategory = async (id: string, name: string) => {
//   console.log("Updating category:", { id, name });
//   const response = await axiosInstance.patch(`/categoris/${id}`, { name });
//   console.log("Category updated:", response.data);
//   return response.data;
// };

export const updateCategory = async (id: string, name: string, type: string) => {
  const response = await axiosInstance.patch(`/categoris/${id}`, { name, type });
  return response.data;
}
export const deleteCategory = async (id: string) => {
  const response = await axiosInstance.delete(`/categoris/${id}`);
  return response.data;
};