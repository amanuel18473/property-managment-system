import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import { deleteCategory } from "@/services/category.service";

interface Category {
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface CategoriesResponse {
  message: string;
  result: number;
  categories: Category[];
}

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      try {
        console.log(
          "Fetching categories from:",
          `${axiosInstance.defaults.baseURL}/categories`
        );
        const { data } = await axiosInstance.get<CategoriesResponse>(
          "/categories"
        );
        console.log("Categories response:", data); // Debug log
        return data?.doc;
      } catch (error: any) {
        console.error("Error fetching categories:", {
          message: error.message,
          response: error.response?.data,
          status: error.response?.status,
          config: error.config,
        });
        throw error;
      }
    },
    retry: 1, // Only retry once on failure
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
  });
};

export const useDeleteCategory = () => {
  return async (id: string) => {
    await deleteCategory(id);
  };
};
