import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios-instance";
import { deleteCategory } from "@/services/category.service";

interface Category {
  _id: string;
  name: string;
  type: string; // <-- Add this line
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
      const categories: Category[] = Array.isArray(data.data) ? data.data : [];
      // Normalize type to capitalize first letter for consistency
      return categories.map((cat) => ({
        ...cat,
        type:
          typeof cat.type === "string"
            ? cat.type.charAt(0).toUpperCase() + cat.type.slice(1).toLowerCase()
            : cat.type,
      }));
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
