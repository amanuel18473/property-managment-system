import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import { deleteCategory } from "@/services/category.service";

interface Category {
  _id: string;
  name: string;
  type: string;
  createdAt: string;
  updatedAt: string;
}

interface CategoriesResponse {
  message: string;
  result: number;
  data: Category[];
}

export const useCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await axiosInstance.get<CategoriesResponse>(
        "/categories?type=Property"
      );
      console.log("Fetched categories:", data);
      // Ensure we always return an array
      const categories = Array.isArray(data.data) ? data.data : [];
      return categories;
    },
    retry: 1,
    staleTime: 5 * 60 * 1000,
  });
};

export const useDeleteCategory = () => {
  return async (id: string) => {
    await deleteCategory(id);
  };
};
