import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import {
  getAllMachinery,
  getMachineryById,
  createMachinery,
  updateMachinery,
  deleteMachinery,
  getAllMachineryWithoutCategory,
} from "@/services/machinery-service";
import { SearchFiltersParam } from "@/types/search-filters-param.enum";
import { useMachineryFilterParams } from "./useMachineryFilterParams";

type MachineryFilters = Partial<Record<SearchFiltersParam, string>>;

//**======== get all / filtered machineries ======== */
export const useMachineryList = ({
  limit = 20,
  search,
  page = 1,
  categoryId,
  subcategory,
}: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  subcategory?: { id: string; name: string }[];
  filters?: MachineryFilters;
}) => {
  const filters = useMachineryFilterParams();

  return useQuery({
    queryKey: [
      "machinery",
      page,
      limit,
      page,
      categoryId,
      subcategory,
      filters ? JSON.stringify(filters) : null,
    ],
    queryFn: () =>
      getAllMachinery({
        categoryId,
        filters,
        subcategory,
        page,
        limit,
        search,
      }),
    placeholderData: keepPreviousData,
  });
};


//**======== get all / filtered machineries ======== */
export const useMachineryListWithoutCategory = ({
  limit = 20,
  search,
  page = 1,
  categoryId,
  subcategory,
}: {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  subcategory?: { id: string; name: string }[];
  filters?: MachineryFilters;
}) => {
  const filters = useMachineryFilterParams();

  return useQuery({
    queryKey: [
      "machinery",
      page,
      limit,
      page,
      categoryId,
      subcategory,
      filters ? JSON.stringify(filters) : null,
    ],
    queryFn: () =>
      getAllMachineryWithoutCategory({
        categoryId,
        filters,
        subcategory,
        page,
        limit,
        search,
      }),
    placeholderData: keepPreviousData,
  });
};

//**======== get a single machinery ======== */
export const useMachinery = ({ id }: { id: string }) =>
  useQuery({
    queryKey: ["machinery", id],
    queryFn: () => getMachineryById(id),
  });
//**======== create a new machinery (optimistic) ======== */
export const useCreateMachinery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMachinery,
    onMutate: async (newMachinery) => {
      await queryClient.cancelQueries({ queryKey: ["machinery"] });

      const previousData = queryClient.getQueryData<any>(["machinery"]);

      queryClient.setQueryData<any>(["machinery"], (old: any) => {
        const updated = {
          ...old,
          data: [newMachinery, ...(old?.data || [])], // optimistic prepend
        };
        return updated;
      });

      return { previousData };
    },
    onError: (_err, _newMachinery, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["machinery"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["machinery"] });
    },
  });
};

//**======== update a machinery (optimistic) ======== */
export const useUpdateMachinery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMachinery,
    onMutate: async (updatedMachinery) => {
      await queryClient.cancelQueries({ queryKey: ["machinery"] });

      const previousData = queryClient.getQueryData<any>(["machinery"]);

      queryClient.setQueryData<any>(["machinery"], (old: any) => {
        const updatedList = (old?.data || []).map((item: any) =>
          item.id === updatedMachinery.id
            ? { ...item, ...updatedMachinery }
            : item
        );
        return { ...old, data: updatedList };
      });

      return { previousData };
    },
    onError: (_err, _updatedMachinery, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["machinery"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["machinery"] });
    },
  });
};

//**======== delete a machinery (optimistic) ======== */
export const useDeleteMachinery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMachinery,
    onMutate: async ({ id }: { id: string }) => {
      await queryClient.cancelQueries({ queryKey: ["machinery"] });

      const previousData = queryClient.getQueryData<any>(["machinery"]);

      queryClient.setQueryData<any>(["machinery"], (old: any) => {
        const filtered = (old?.data || []).filter(
          (item: any) => item.id !== id
        );
        return { ...old, data: filtered };
      });

      return { previousData };
    },
    onError: (_err, _id, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["machinery"], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["machinery"] });
    },
  });
};
