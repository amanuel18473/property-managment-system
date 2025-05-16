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

// Define the payload type for property creation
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
  location: { latitude: number; longitude: number };
  floor: number;
};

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
    mutationFn: async (data: Partial<Property> & { locationLat?: number; locationLng?: number }) => {
      // Transform data to match API requirements
      const payload: CreatePropertyPayload = {
        name: data.name || "",
        status: data.status || "rent",
        furnished: data.furnished || "",
        price: data.price || 0,
        rooms: {
          bedRooms: data.rooms?.bedRooms || 0,
          bathRooms: data.rooms?.bathRooms || 0,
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
        features: data.additionalFeatures || [],
        location: {
          latitude: (data as any).locationLat || 0,
          longitude: (data as any).locationLng || 0,
        },
        floor: data.floor || 0,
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
