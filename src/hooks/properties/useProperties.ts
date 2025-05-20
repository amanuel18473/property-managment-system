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
  status: string;
  furnished: string;
  price: number;
  rooms: { bedRooms: number; bathRooms: number };
  area: string;
  category: string;
  agency: string;
  description: string;
  address: { street: string; city: string; country: string };
  images: string[];
  features: string[];
  location: string; // ✅ fixed
  floor: number;
  videoURL: string; // ✅ added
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

//**=====create a new property====== */
export const useCreateProperty = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Property> & { locationLat?: number; locationLng?: number }) => {
      // Transform data to match API requirements
     const payload: CreatePropertyPayload = {
  name: data.name || "",
  status: data.status || "rent",
  furnished: data.furnished || "",
 price: Number(data.price) || 0,
floor: Number(data.floor) || 0,
rooms: {
  bedRooms: Number(data.rooms?.bedRooms) || 0,
  bathRooms: Number(data.rooms?.bathRooms) || 0,
},

  area: data.area || "",
  category: data.category?.id || "",
  agency: data.agency?.id || "",
  description: data.description || "",
  address: {
    street: data.address?.street || "",
    city: data.address?.city || "",
    country: data.address?.country || "",
  },
  images: data.images || [],
  features: data.features || [],
  location: data.location || "",
  videoURL: data.videoURL || "", // ✅ added
};

      return createProperty(payload);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["properties"] }),
  });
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
    mutationFn: ({ id, data }: { id: string; data: Property }) =>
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
