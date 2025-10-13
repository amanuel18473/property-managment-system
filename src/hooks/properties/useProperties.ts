import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getPropertiesByCategoryId,
  getAllCities,
  getAllPropertiesWithoutCategory,
} from "@/services/property-service";
import { Property, PropertyResponse } from "@/types/property.type";
import { AppError, getErrorMessage } from "@/lib/error-handling";
import { toast } from "sonner";
import { PropertyFormData } from "@/lib/validation/property-validation";

export type CreatePropertyPayload = {
  name: string;
  propertyStatus: "Sell" | "Rent";
  furnishType:  "Furnished" |"Semi-furnished" | "Unfurnished";
  price: number;
  floor: number;
  rooms: {
    bedRooms: number;
    bathRooms: number;
  };
  squareArea: string;
  category: string; // ID
  agentId: string; // ID
  description: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  images: (File | string)[]; // URLs or file paths
  features: string[];
  mapUrl: string;
  videoUrl: string;
};

export type UpdatePropertyPayload = Partial<CreatePropertyPayload>;

//**=====get all properties====== */
export const useProperties = ({
  page,
  limit,
  search,
  propertyStatus,
  category,
  city,
  bedrooms,
  bathrooms,
}: {
  page: number;
  limit: number;
  search: string;
  propertyStatus?: string | null;
  category?: string | null;
  city?: string | null;
  bedrooms?: number;
  bathrooms?: number;
}) => {
  return useQuery<PropertyResponse, Error>({
    queryKey: ["properties", page, limit, search, propertyStatus, category, city, bedrooms, bathrooms],
    queryFn: () =>
      getAllProperties({
        page,
        limit,
        search,
        status: propertyStatus,
        category,
        city,
        bedrooms,
        bathrooms,
      }),
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep data in cache for 10 minutes
    placeholderData: (previousData) => previousData, // Keep previous data while fetching new data
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    retry: 1, // Only retry once on failure
  });
};


//**=====get all properties====== */
export const usePropertiesWithoutCategory = ({
  page,
  limit,
  search,
  propertyStatus,
  category,
  city,
  bedrooms,
  bathrooms,
}: {
  page: number;
  limit: number;
  search: string;
  propertyStatus?: string | null;
  category?: string | null;
  city?: string | null;
  bedrooms?: number;
  bathrooms?: number;
}) => {
  return useQuery<PropertyResponse, Error>({
    queryKey: ["properties", page, limit, search, propertyStatus, category, city, bedrooms, bathrooms],
    queryFn: () =>
      getAllPropertiesWithoutCategory({
        page,
        limit,
        search,
        status: propertyStatus,
        category,
        city,
        bedrooms,
        bathrooms,
      }),
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep data in cache for 10 minutes
    placeholderData: (previousData) => previousData, // Keep previous data while fetching new data
    refetchOnWindowFocus: false, // Don't refetch when window regains focus
    retry: 1, // Only retry once on failure
  });
};

//**=====get a single property====== */
export const useProperty = (id: string) =>
  useQuery<Property, Error>({
    queryKey: ["property", id],
    queryFn: () => getPropertyById(id),
  });

//**=====get properties by category====== */
export const usePropertiesByCategory = (categoryId: string, search?: string) =>
  useQuery<Property[], Error>({
    queryKey: ["properties", categoryId, search],
    queryFn: () => getPropertiesByCategoryId(categoryId, undefined, search),
    enabled: !!categoryId, // Only fetch if categoryId is provided
  });

//**=====create a property====== */
export const useCreateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation<Property, Error, PropertyFormData>({
    mutationFn: createProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success("Property created successfully");
    },
    onError: (error: Error) => {
      toast.error("Error", {
        description: getErrorMessage(error),
      });
    },
  });
};

//**=====update a property====== */
export const useUpdateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation<Property, Error, { id: string; data: PropertyFormData }>({
    mutationFn: updateProperty,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success("Property updated successfully");
    },
    onError: (error: Error) => {
      toast.error("Error", {
        description: getErrorMessage(error),
      });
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
      toast.success("Property deleted successfully");
    },
    onError: (error: Error) => {
      toast.error("Error", {
        description: getErrorMessage(error),
      });
    },
  });
};

//**=====get all cities====== */
export const useCities = () => {
  return useQuery<string[], Error>({
    queryKey: ["cities"],
    queryFn: () => getAllCities(),
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep data in cache for 10 minutes
  });
};
