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
  return res.data;
};

export const getPropertiesByCategoryId = async (
  categoryId: string
): Promise<Property[]> => {
  const response = await axiosInstance.get(
    `/properties/property/${categoryId}`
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
  const res = await axiosInstance.post("/properties", transformedFormedData, {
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
    `${propertyBaseUrl}/${id}`,
    transformedFormedData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return res.data;
};

export const deleteProperty = async (id: string): Promise<void> => {
  try {
    const res = await axiosInstance.delete(`${propertyBaseUrl}/${id}`);
    return res.data;
  } catch (error) {
    return handleApiError(error);
  }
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

  // Add each field individually
  formData.append("name", data.name);
  formData.append("status", data.status);
  formData.append("furnished", data.furnished);
  formData.append("price", data.price.toString());
  formData.append("area", data.area);
  formData.append("floor", data.floor.toString());
  formData.append("rooms", JSON.stringify(data.rooms));
  formData.append("address", JSON.stringify(data.address));
  formData.append("category", data.category);
  formData.append("description", data.description);
  formData.append("location", JSON.stringify(data.location));
  formData.append("videoURL", JSON.stringify(data.videoURL));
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
