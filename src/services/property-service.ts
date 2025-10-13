import axiosInstance from "@/lib/axios-instance";
import { Property, PropertyResponse } from "@/types/property.type";
import { handleApiError, AppError } from "@/lib/error-handling";
import { PropertyFormData } from "@/lib/validation/property-validation";

const propertyBaseUrl = "/categories/properties";
const newPropertyBaseUrl = "/properties";



export const getAllPropertiesWithoutCategory = async ({
  search,
  limit,
  page,
  status,
  category,
  city,
  bedrooms,
  bathrooms,
}: {
  search?: string;
  limit?: number;
  page?: number;
  status?: string | null;
  category?: string | null;
  city?: string | null;
  bedrooms?: number;
  bathrooms?: number;
}): Promise<PropertyResponse> => {
  try {
    const params = new URLSearchParams();
    
    if (search && search.trim().length >= 3) params.append('search', search.trim());
    if (limit) params.append('limit', limit.toString());
    if (page) params.append('page', page.toString());
    if (status) params.append('propertyStatus', status);
    if (category) params.append('category', category);
    if (city) params.append('city', city);
    if (bedrooms) params.append('bedrooms', bedrooms.toString());
    if (bathrooms) params.append('bathrooms', bathrooms.toString());

    const queryString = params.toString();
    const url = queryString ? `${newPropertyBaseUrl}?${queryString}` : newPropertyBaseUrl;
    
    
    const res = await axiosInstance.get(url);
 
    
    if (!res.data || !res.data.data) {
      throw new AppError("No properties found", 404, "NOT_FOUND");
    }

    return res.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getAllProperties = async ({
  search,
  limit,
  page,
  status,
  category,
  city,
  bedrooms,
  bathrooms,
}: {
  search?: string;
  limit?: number;
  page?: number;
  status?: string | null;
  category?: string | null;
  city?: string | null;
  bedrooms?: number;
  bathrooms?: number;
}): Promise<PropertyResponse> => {
  try {
    const params = new URLSearchParams();
    
    if (search && search.trim().length >= 3) params.append('search', search.trim());
    if (limit) params.append('limit', limit.toString());
    if (page) params.append('page', page.toString());
    if (status) params.append('propertyStatus', status);
    if (category) params.append('category', category);
    if (city) params.append('city', city);
    if (bedrooms) params.append('bedrooms', bedrooms.toString());
    if (bathrooms) params.append('bathrooms', bathrooms.toString());

    const queryString = params.toString();
    const url = queryString ? `${propertyBaseUrl}?${queryString}` : propertyBaseUrl;
    
    
    const res = await axiosInstance.get(url);
 
    
    if (!res.data || !res.data.data) {
      throw new AppError("No properties found", 404, "NOT_FOUND");
    }

    return res.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getPropertiesByCategoryId = async (
  categoryId: string,
  status?: string,
  search?: string,
  bedrooms?: number,
  bathrooms?: number
): Promise<Property[]> => {
  try {
    if (!categoryId) {
      throw new AppError("Category ID is required", 400, "BAD_REQUEST");
    }

    if (typeof categoryId !== "string" || categoryId.trim() === "") {
      throw new AppError("Invalid category ID provided", 400, "BAD_REQUEST");
    }

    const params = new URLSearchParams();
    params.append('sort', '-createdAt');
    
    if (status) {
      params.append('status', status);
    }
    
    if (search && search.trim().length >= 3) {
      params.append('search', search.trim());
    }
    if (bedrooms) params.append('bedrooms', bedrooms.toString());
    if (bathrooms) params.append('bathrooms', bathrooms.toString());

    const queryString = params.toString();
    const url = `properties/${categoryId}?${queryString}`;

    const response = await axiosInstance.get(url);

    if (!response.data || !response.data.data) {
      throw new AppError("No properties found for this category", 404, "NOT_FOUND");
    }

    return response.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const getPropertyById = async (id: string): Promise<Property> => {
  try {
    if (!id) {
      throw new AppError("Property ID is required", 400, "BAD_REQUEST");
    }

    const res = await axiosInstance.get(`/property/${id}`);
    
    if (!res.data || !res.data.data) {
      throw new AppError("Property not found", 404, "NOT_FOUND");
    }

    return res.data.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const createProperty = async (data: PropertyFormData): Promise<Property> => {
  try {
    if (!data.agentId) {
      throw new AppError("Agent ID is required", 400, "BAD_REQUEST");
    }

    if (!data.category) {
      throw new AppError("Category is required", 400, "BAD_REQUEST");
    }

    const transformedFormedData = transformToPropertyFormData(data);
    
    const res = await axiosInstance.post("/property", transformedFormedData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    
    if (!res.data) {
      throw new AppError("Failed to create property", 500, "INTERNAL_SERVER_ERROR");
    }
    
    return res.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const updateProperty = async ({
  id,
  data,
}: {
  id: string;
  data: PropertyFormData;
}): Promise<Property> => {
  try {
    // Debug: Log input parameters

    if (!id) {
      throw new AppError("Property ID is required", 400, "BAD_REQUEST");
    }

    if (!data.agentId) {
      throw new AppError("Agent ID is required", 400, "BAD_REQUEST");
    }

    if (!data.category) {
      throw new AppError("Category is required", 400, "BAD_REQUEST");
    }

    const transformedFormedData = transformToPropertyFormData(data);

    // Debug: Log transformed FormData
    if (transformedFormedData instanceof FormData) {
      for (let pair of transformedFormedData.entries()) {
        if (pair[1] instanceof File) {
        } else {
          console.log(pair[0], pair[1]);
        }
      }
    }

    const res = await axiosInstance.patch(
      `/property/${id}`,
      transformedFormedData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      }
    );

    // Debug: Log response
    

    if (!res.data) {
      throw new AppError("Failed to update property", 500, "INTERNAL_SERVER_ERROR");
    }

    return res.data;
  } catch (error) {
    return handleApiError(error);
  }
};

export const deleteProperty = async (id: string): Promise<void> => {
  try {
    if (!id) {
      throw new AppError("Property ID is required", 400, "BAD_REQUEST");
    }

    await axiosInstance.delete(`/property/${id}`);
  } catch (error) {
    return handleApiError(error);
  }
};

export const transformToPropertyFormData = (data: PropertyFormData) => {
  const formData = new FormData();
  console.log("Transforming property data:", data);

  // Add each field individually, matching backend schema
  formData.append("name", data.name);
  formData.append("propertyStatus", data.propertyStatus);
  formData.append("furnishType", data.furnishType);
  formData.append("price", data.price.toString());
  formData.append("squareArea", data.squareArea);
  formData.append("floor", data.floor.toString());
  
  // Handle rooms data properly
  if (data.rooms) {
    formData.append("rooms", JSON.stringify(data.rooms));
  }
  
  formData.append("address", JSON.stringify(data.address));
  
  // Ensure agent is properly set
  if (!data.agentId) {
    throw new Error("Agent ID is required");
  }
  formData.append("agent", data.agentId);
  
  // Handle category - ensure it's the ID
  if (!data.category) {
    throw new Error("Category ID is required");
  }
  formData.append("category", data.category);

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

  // Handle new images
  if (Array.isArray(data.images)) {
    data.images.forEach((image) => {
      if (image instanceof File) {
        formData.append("images", image);
      }
    });
  }

  // Handle existing image URLs - pass the full image objects
  if (Array.isArray(data.imageUrls) && data.imageUrls.length > 0) {
    // Pass the complete image objects as JSON string
    formData.append("imageUrls", JSON.stringify(data.imageUrls));
  }

  // Log the final FormData for debugging
  for (let pair of formData.entries()) {
    if (pair[1] instanceof File) {
      console.log(pair[0], `File: ${pair[1].name}`);
    } else {
      console.log(pair[0], pair[1]);
    }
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
    return []; // Return empty array on error
  }
};
