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
      const { data } = await axiosInstance.get<CategoriesResponse>(
        "/categories"
      );
      // Always return an array, never undefined
      return data?.categories || [];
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
