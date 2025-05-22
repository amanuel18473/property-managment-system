
"use server"
import axiosInstance from "@/lib/axios-instance";
import { Property } from "@/types/property.type";
import { console } from "inspector";

const propertyBaseUrl = "/properties";

export const getAllProperties = async (): Promise<Property[]> => {
  const res = await axiosInstance.get(propertyBaseUrl);
  return res.data.doc; // assuming `property` key based on your code
};
export const getPropertiesByCategoryId = async (
  categoryId: string
): Promise<Property[]> => {
  const response = await axiosInstance.get(`/properties/property/${categoryId}`);
  return response.data.doc;
};

export const getPropertyById = async (id: string): Promise<Property> => {
  const res = await axiosInstance.get(`${propertyBaseUrl}/${id}`);
  return res.data.doc; // assuming `property` key based on your code
};

// Accepts custom payload for create
export const createProperty = async (data:any ) => {  
  console.log("createProperty ~ data:~~#############################~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~", data);
  const res = await axiosInstance.post('/properties', data);
  console.log("createProperty!!!!!!!!!!!!!!!! ~ res:", res);
  return res.data;
  
};

export const updateProperty = async (id: string, data: Property) => {
  const res = await axiosInstance.patch(`${propertyBaseUrl}/${id}`, data);
  return res.data;
};

export const deleteProperty = async (id: string) => {
  const res = await axiosInstance.delete(`${propertyBaseUrl}/${id}`);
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
