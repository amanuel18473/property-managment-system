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
  city,
}: {
  search?: string;
  limit?: number;
  page?: number;
  status?: string | null;
  category?: string | null;
  city?: string | null;
}): Promise<PropertyResponse> => {
  console.log("=== Getting All Properties ===");
  console.log("Request Parameters:", {
    search,
    limit,
    page,
    status,
    category,
    city
  });

  const params = new URLSearchParams();
  
  if (search) params.append('search', search);
  if (limit) params.append('limit', limit.toString());
  if (page) params.append('page', page.toString());
  if (status) params.append('propertyStatus', status);
  if (category) params.append('category', category);
  if (city) params.append('city', city);

  const queryString = params.toString();
  const url = queryString ? `${propertyBaseUrl}?${queryString}` : propertyBaseUrl;
  
  console.log("Request URL:", url);

  const res = await axiosInstance.get(url);
  
  console.log("Response Status:", res.status);
  console.log("Response Data:", res.data);
  
  if (res.status !== 200) {
    throw new Error("Failed to fetch properties");
  }

  if (!res.data || !res.data.data) {
    throw new Error("No properties found");
  }

  return res.data;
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
  try {
    console.log("=== Update Property Debug ===");
    console.log("Input data:", data);
    
    const transformedFormedData = transformToPropertyFormData(data);
    console.log("Transformed FormData contents:");
    for (let pair of transformedFormedData.entries()) {
      if (pair[1] instanceof File) {
        console.log(pair[0], `File: ${pair[1].name}`);
      } else {
        console.log(pair[0], pair[1]);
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
        throw new Error("Server error occurred while updating property. Please try again later.");
      }
    }
    throw error;
  }
};

export const deleteProperty = async (id: string) => {
  const res = await axiosInstance.delete( `/property/${id}`,);
  return res.data;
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
  formData.append("rooms", JSON.stringify(data.rooms));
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
  console.log("Final FormData contents:");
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
    console.error("Error fetching cities:", error);
    return []; // Return empty array on error
  }
};
