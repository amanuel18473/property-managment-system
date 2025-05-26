"use server";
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
  //***==== pass them in params!!!!!!! */
  //***==== pass them in params!!!!!!! */
  //***==== don't forget pass them in params!!!!!!! */
  //***==== don't forget pass them in params!!!!!!! */
  const res = await axiosInstance.get(propertyBaseUrl);
  console.log("getAllProperties response:", res.data);
  if (res.status !== 200) {
    throw new Error("Failed to fetch properties");
  }
  console.log("getAllProperties response data:", res.data);
  if (!res.data || !res.data) {
    throw new Error("No properties found");
  }
  console.log("getAllProperties response doc:", res.data);    
  return res.data;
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
  categoryId: string
): Promise<Property[]> => {
  console.log("Fetching properties for category ID:", categoryId);
  if (!categoryId) {
    throw new Error("Category ID is required to fetch properties");
  }
  console.log("Making API request to fetch properties for category ID:", categoryId);
  // Ensure the categoryId is a valid string
  if (typeof categoryId !== "string" || categoryId.trim() === "") {
    throw new Error("Invalid category ID provided");
  }
  console.log("Making API request to fetch properties for category ID:", categoryId);
  // Make the API request to fetch properties by category ID
  console.log("Making API request to fetch properties for category ID:", categoryId);     
  const response = await axiosInstance.get(
    `/properties/${categoryId}`
  );
  return response.data.doc;
};

export const getPropertyById = async (id: string): Promise<Property> => {
  const res = await axiosInstance.get(`${propertyBaseUrl}/${id}`);
  return res.data.doc;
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
  const transformedFormedData = transformToPropertyFormData(data);
  console.log("property form data before creating", transformedFormedData);
  const res = await axiosInstance.post("/property", transformedFormedData, {
  
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
  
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
        "Content-Type": "multipart/form-data",
      },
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

const transformToPropertyFormData = (data: PropertyFormData) => {
  const formData = new FormData();

  // Add each field individually, matching backend schema
  formData.append("name", data.name);
  formData.append("status", data.status); // Rent, Rented, Sell, Sold
  formData.append("furnishType", data.furnished); // Furnished, Semi-furnished, Unfurnished
  formData.append("price", data.price.toString());
  formData.append("squareArea", data.area); // was area
  formData.append("floor", data.floor.toString());
  formData.append("rooms", JSON.stringify(data.rooms));
  formData.append("address", JSON.stringify(data.address));
  formData.append("categoryId", data.category); // was category
  formData.append("description", data.description);
  if (data.videoURL) {
    formData.append("videoUrl", data.videoURL);
  }
  formData.append("features", JSON.stringify(data.features));
  formData.append("agency", data.agency);

  if (Array.isArray(data.images)) {
    data.images.forEach((image) => {
      if (image) formData.append("images", image);
    });
  }

  formData.append("imageUrls", JSON.stringify(data.imageUrls ?? [""]));

  return formData;
};
