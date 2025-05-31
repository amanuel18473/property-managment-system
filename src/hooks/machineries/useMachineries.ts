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

//**======== get a single machinery ======== */
export const useMachinery = ({ id }: { id: string }) =>
  useQuery({
    queryKey: ["machinery", id],
    queryFn: () => getMachineryById(id),
  });

//**======== create a new machinery ======== */
export const useCreateMachinery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createMachinery,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["machinery"] }),
  });
};

//**======== update a machinery ======== */
export const useUpdateMachinery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateMachinery,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["machinery"] }),
  });
};

//**======== delete a machinery ======== */
export const useDeleteMachinery = () => {
  const queryClient = useQueryClient();
  const res = useMutation({
    mutationFn: deleteMachinery,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["machinery"] }),
  });
  console.log(`deleting machinery use delete query`, res);
  return res;
};
