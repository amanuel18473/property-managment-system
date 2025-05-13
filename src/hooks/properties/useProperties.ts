import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from "@/services/property-service";

//**=====get all properties====== */
export const useProperties = () =>
  useQuery({ queryKey: ["properties"], queryFn: getAllProperties });

//**=====get a single property====== */
export const useProperty = (id: string) =>
  useQuery({ queryKey: ["property", id], queryFn: () => getPropertyById(id) });

//**=====create a new property====== */
export const useCreateProperty = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProperty,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });
};

// export const usePropertiesByCategory = (categoryId: string) =>
//   useQuery({
//     queryKey: ["properties", categoryId],
//     queryFn: () => getPropertiesByCategoryId(categoryId),
//     enabled: !!categoryId, // Only fetch if categoryId is provided
//   });

//**=====update a property====== */
export const useUpdateProperty = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      updateProperty(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });
};

//**=====delete a property====== */
export const useDeleteProperty = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProperty,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });
};
