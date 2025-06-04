import axiosInstance from "@/lib/axios-instance";
import { Property, PropertyResponse } from "@/types/property.type";

import axios from "axios";
import { PropertyFormData } from "@/lib/validation/property-validation";

const propertyBaseUrl = "/properties";

export const getAllProperties = async ({
  search,
  limit,
  page,
  status,
  category,
}: {
  search?: string;
  limit?: number;
  page?: number;
  status?: string | null;
  category?: string | null;
}): Promise<PropertyResponse> => {
  const params = new URLSearchParams();
  
  if (search) params.append('search', search);
  if (limit) params.append('limit', limit.toString());
  if (page) params.append('page', page.toString());
  if (status) params.append('status', status);
  if (category) params.append('category', category);

  const queryString = params.toString();
  const url = queryString ? `${propertyBaseUrl}?${queryString}` : propertyBaseUrl;

  const res = await axiosInstance.get(url);
  
  if (res.status !== 200) {
    throw new Error("Failed to fetch properties");
  }

  if (!res.data || !res.data.data) {
    throw new Error("No properties found");
  }

  // Transform the response to match PropertyResponse type
  const transformedResponse: PropertyResponse = {
    message: res.data.message,
    status: res.data.success ? "success" : "error",
    result: res.data.pagination?.total || 0,
    code: res.status,
    pagination: res.data.pagination,
    data: res.data.data
  };

  return transformedResponse;
};


export const getPropertiesBySearch = async (
  search: string,
  limit: number = 10,
  page: number = 1
): Promise<PropertyResponse> => {
  console.log("Fetching properties with search:", search);
  if (!search) {
    throw new Error("Search term is required to fetch properties");
  }
  console.log("Making API request to fetch properties with search:", search);
  const response = await axiosInstance.get(
    `${propertyBaseUrl}/search?search=${encodeURIComponent(search)}&limit=${limit}&page=${page}`
  );
  return response.data;
};
export const getPropertiesByCategoryId = async (
  categoryId: string,
  status?: string
): Promise<Property[]> => {
  if (!categoryId) {
    throw new Error("Category ID is required to fetch properties");
  }

  if (typeof categoryId !== "string" || categoryId.trim() === "") {
    throw new Error("Invalid category ID provided");
  }

  let url = `properties/${categoryId}?sort=-createdAt`;
  if (status) {
    url += `&status=${status}`;
  }

  const response = await axiosInstance.get(url);

  if (!response.data || !response.data.data) {
    throw new Error("No properties found for this category");
  }

  return response.data.data;
};

export const getPropertyById = async (id: string): Promise<Property> => {
  try {
    const res = await axiosInstance.get(`/property/${id}`);
    
    if (!res.data || !res.data.data) {
      throw new Error("No property data found");
    }

    return res.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

const handleApiError = (error: unknown): never => {
  if (axios.isAxiosError(error)) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    if (error.response) {
      throw new Error(
        error.response.data?.message || "Server error. Please try again."
      );
    }
    if (error.request) {
      throw new Error("No response from server. Please check your connection.");
    }
    throw new Error(`Request setup failed: ${error.message}`);
  }
  throw error;
};

export const createProperty = async (
  data: PropertyFormData
): Promise<Property> => {
  try {
    console.log("Creating property with data:", data);
    const transformedFormedData = transformToPropertyFormData(data);
    console.log("Transformed form data:", transformedFormedData);
    
    const res = await axiosInstance.post("/property", transformedFormedData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    
    if (!res.data) {
      throw new Error("No response data received from server");
    }
    
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Server error details:", {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      
      if (error.response?.status === 500) {
        throw new Error("Server error occurred while creating property. Please try again later.");
      }
    }
    throw error;
  }
};

export const updateProperty = async ({
  id,
  data,
}: {
  id: string;
  data: PropertyFormData;
}): Promise<Property> => {
  const transformedFormedData = transformToPropertyFormData(data);
  console.log("property form data before updating", transformedFormedData);
  const res = await axiosInstance.patch(
    `/property/${id}`,
    transformedFormedData,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  );
  return res.data;
};

export const deleteProperty = async (id: string) => {
  const res = await axiosInstance.delete( `/property/${id}`,);
  return res.data;
};
// export const createBookmark = async (name: string, type: string) => {
//   console.log("Creating booking:", { itemType, item });
//   const response = await axiosInstance.post("/bookmark", { itemType, item });
//   console.log("booking created:", response.data);
//   return response.data;
// };
// export const getAllCategories = async (): Promise<Category[]> => {
//   try {
//     const response = await axiosInstance.get("/categoris");
//     console.log("Fetched categories:", response.data);
//     return response.data.doc || []; // Return an empty array if `doc` is undefined
//   } catch (error) {
//     console.error("Error fetching categories:", error);
//     return []; // Return an empty array in case of an error
//   }
// };

export const transformToPropertyFormData = (data: PropertyFormData) => {
  const formData = new FormData();
  console.log("Transforming property data:", data);

  // Add each field individually, matching backend schema
  formData.append("name", data.name);
  formData.append("status", data.status);
  formData.append("furnishType", data.furnishType);
  formData.append("price", data.price.toString());
  formData.append("squareArea", data.squareArea);
  formData.append("floor", data.floor.toString());
  formData.append("rooms", JSON.stringify(data.rooms));
  formData.append("address", JSON.stringify(data.address));
  
  // Ensure agent is properly set
  if (!data.agentId) {
    throw new Error("Agent ID is required");
  }
  formData.append("agent", data.agentId);
  
  // Handle category - ensure it's the ID
  if (typeof data.category === 'string') {
    formData.append("category", data.category);
  } else if (data.category && typeof data.category === 'object' && 'id' in data.category) {
    formData.append("category", (data.category as { id: string }).id);
  }

  // Optional fields
  if (data.description) {
    formData.append("description", data.description);
  }
  if (data.videoUrl) {
    formData.append("videoUrl", data.videoUrl);
  }
  if (data.mapUrl) {
    formData.append("mapUrl", data.mapUrl);
  }

  // Handle features array - ensure it's a proper array
  let featuresArray: string[] = [];
  if (Array.isArray(data.features)) {
    featuresArray = data.features;
  } else if (typeof data.features === 'string') {
    try {
      const parsedFeatures = JSON.parse(data.features);
      if (Array.isArray(parsedFeatures)) {
        featuresArray = parsedFeatures;
      }
    } catch {
      // If parsing fails, use empty array
      featuresArray = [];
    }
  }
  // Send features as individual array items
  featuresArray.forEach(feature => {
    formData.append("features[]", feature);
  });

  // Handle images
  if (Array.isArray(data.images)) {
    data.images.forEach((image) => {
      if (image instanceof File) {
        formData.append("images", image);
      }
    });
  }

  // Handle existing image URLs - only append if there are URLs
  if (Array.isArray(data.imageUrls) && data.imageUrls.length > 0) {
    // Extract URLs from image objects if needed
    const urls = data.imageUrls.map(url => {
      if (typeof url === 'string') return url;
      if (url && typeof url === 'object' && 'url' in url) {
        return (url as { url: string }).url;
      }
      return null;
    }).filter((url): url is string => url !== null);
    
    if (urls.length > 0) {
      formData.append("imageUrls", JSON.stringify(urls));
    }
  }

  // Log the final FormData for debugging
  console.log("Final FormData contents:");
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  return formData;
};

export const getAllCities = async (): Promise<string[]> => {
  try {
    const response = await axiosInstance.get(`${propertyBaseUrl}/cities/all`);
    if (!response.data || !response.data.data) {
      throw new Error("No cities data found");
    }
    // Return the cities array from the data property
    return Array.isArray(response.data.data) ? response.data.data : [];
  } catch (error) {
    console.error("Error fetching cities:", error);
    return []; // Return empty array on error
  }
};
