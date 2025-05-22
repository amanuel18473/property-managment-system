import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertiesByCategoryId,
} from "@/services/property-service";
import { Property } from "@/types/property.type";

export type CreatePropertyPayload = {
  name: string;
  status: "rent" | "sale";
  furnished: string;
  price: number;
  floor: number;
  rooms: {
    bedRooms: number;
    bathRooms: number;
  };
  area: string;
  category: string; // ID
  agency: string; // ID
  description: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  images: string[]; // URLs or file paths
  features: string[];
  location: string;
  videoURL: string;
};



//**=====get all properties====== */
export const useProperties = () =>{
  console.log("getting all properties");
  const res= useQuery({ queryKey: ["properties"], queryFn: getAllProperties });
  console.log("🚀 ~ file: useProperties.ts:20 ~ useProperties ~ res:", res);
  return res;
}

//**=====get a single property====== */
export const useProperty = (id: string) =>
  useQuery({ queryKey: ["property", id], queryFn: () => getPropertyById(id) });
//**=====get properties by category====== */

export const useCreateProperty = () => {
  const queryClient = useQueryClient();

  const res= useMutation({
    
    mutationFn:createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
  console.log("🚀@@@@@@@@@@ ~ file: useProperties.ts:60 ~ useCreateProperty ~ res:", res);
  return res;
};


export const usePropertiesByCategory = (categoryId: string) =>
  useQuery({
    queryKey: ["properties", categoryId],
    queryFn: () => getPropertiesByCategoryId(categoryId),
    enabled: !!categoryId, // Only fetch if categoryId is provided
  });

//**=====update a property====== */
export const useUpdateProperty = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Property> }) =>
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
