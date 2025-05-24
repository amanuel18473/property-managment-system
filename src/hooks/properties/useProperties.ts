import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertiesByCategoryId,
} from "@/services/property-service";
import { Property, PropertyResponse } from "@/types/property.type";

export type CreatePropertyPayload = {
  name: string;
  status: "buy" | "rent" | "rented" | "sold";
  furnished: "semi-furnished" | "furnished" | "unfurnished";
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
  images: (File | string)[]; // URLs or file paths
  features: string[];
  location: string;
  videoURL: string;
};

export type UpdatePropertyPayload = Partial<CreatePropertyPayload>;

//**=====get all properties====== */
export const useProperties = ({
  page,
  limit,
  search,
  status,
  category,
}: {
  page: number;
  limit: number;
  search: string;
  status?: string | null;
  category?: string | null;
}) => {
  return useQuery<PropertyResponse>({
    queryKey: ["properties", page, limit, search, status, category],
    queryFn: () =>
      getAllProperties({
        page,
        limit,
        search,
        status,
        category,
      }),
  });
};

//**=====get a single property====== */
export const useProperty = (id: string) =>
  useQuery<Property>({
    queryKey: ["property", id],
    queryFn: () => getPropertyById(id),
  });

//**=====get properties by category====== */
export const usePropertiesByCategory = (categoryId: string) =>
  useQuery<Property[]>({
    queryKey: ["properties", categoryId],
    queryFn: () => getPropertiesByCategoryId(categoryId),
    enabled: !!categoryId, // Only fetch if categoryId is provided
  });

//**=====create a property====== */
export const useCreateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation<Property, Error, CreatePropertyPayload>({
    mutationFn: createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
};

//**=====update a property====== */
export const useUpdateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation<
    Property,
    Error,
    { id: string; data: UpdatePropertyPayload }
  >({
    mutationFn: ({ id, data }) => updateProperty({ id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
};

//**=====delete a property====== */
export const useDeleteProperty = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: deleteProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
};
