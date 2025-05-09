import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllMachinery,
  getMachineryById,
  createMachinery,
  updateMachinery,
  deleteMachinery,
} from "@/services/machinery-service";

//**======== get all machineries ======== */
export const useMachineryList = () =>
  useQuery({ queryKey: ["machinery"], queryFn: getAllMachinery });

//**======== get a single machinery ======== */
export const useMachinery = (id: string) =>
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
  return useMutation({
    mutationFn: deleteMachinery,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["machinery"] }),
  });
};
