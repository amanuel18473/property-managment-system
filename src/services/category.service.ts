import axiosInstance from "@/lib/axios-instance";
import { Category } from "@/types/category";

// Subcategory API helpers
export const createSubCategory = async (name: string, categoryId: string) => {
  const payload = { name, categoryId: categoryId };
  console.log("Creating subcategory:", payload);
  const response = await axiosInstance.post(`/subcategory`, payload);
  console.log("Subcategory created:", response.data);
  return response.data;
};

export const updateSubCategory = async (subCategoryId: string, name: string) => {
  const payload = { name };
  const response = await axiosInstance.patch(`/subcategory/${subCategoryId}`, payload);
  return response.data;
};

export const deleteSubCategory = async (subCategoryId: string) => {
  const response = await axiosInstance.delete(`/subcategory/${subCategoryId}`);
  return response.data;
};

// Update createCategory to send 'subcategories' as an array of strings for Machinery
export const createCategory = async (name: string, type: string, subCategories?: string[]) => {
  console.log("Creating category:", { name, type, subCategories });
  const payload: { name: string; type: string; subcategories?: string[] } = { name, type };
  if (type === "Machinery" && subCategories && subCategories.length > 0) {
    payload.subcategories = subCategories;
  }
  const response = await axiosInstance.post("/category", payload);
  console.log("Category created:", response.data);
  return response.data;
};

export const getAllCategories = async (): Promise<{ data: Category[] }> => {
  try {
    const response = await axiosInstance.get("/categories");
    console.log("Fetched categories@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@:", response.data);
    // Always return the full API response for flexibility
    return { data: response.data.data || [] };
  } catch (error) {
    console.error("Error fetching categories:", error);
    return { data: [] };
  }
};

// export const updateCategory = async (id: string, name: string) => {
//   console.log("Updating category:", { id, name });
//   const response = await axiosInstance.patch(`/categoris/${id}`, { name });
//   console.log("Category updated:", response.data);
//   return response.data;
// };

// Update updateCategory to send 'subcategories' as an array of strings for Machinery
export const updateCategory = async (id: string, name: string, type: string, subCategories?: string[]) => {
  const payload: { name: string; type: string; subcategories?: string[] } = { name, type };
  if (type === "Machinery" && subCategories && subCategories.length > 0) {
    payload.subcategories = subCategories;
  }
  const response = await axiosInstance.patch(`/category/${id}`, payload);
  return response.data;
}
export const deleteCategory = async (id: string) => {
  const response = await axiosInstance.delete(`/category/${id}`);
  return response.data;
};