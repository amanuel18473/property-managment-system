import axiosInstance from "@/lib/axios-instance";
import { Property } from "@/types/property.type";

const propertyBaseUrl = "/properties";

export const getAllProperties = async (): Promise<Property[]> => {
  const res = await axiosInstance.get(propertyBaseUrl);
  return res.data.property; // assuming `property` key based on your code
};
export const getPropertiesByCategoryId = async (
  categoryId: string
): Promise<Property[]> => {
  const response = await axiosInstance.get(`/properties/property/${categoryId}`);
  return response.data.properties;
};
// export const getPropertiesByCategoryId = async (categoryId: string): Promise<Property> => {
//   const res = await axiosInstance.get(`/properties/property/${categoryId}`);
//   return res.data;
// };

export const getPropertyById = async (id: string): Promise<Property> => {
  const res = await axiosInstance.get(`${propertyBaseUrl}/${id}`);
  return res.data;
};

export const createProperty = async (data: Property) => {
  const res = await axiosInstance.post(propertyBaseUrl, data);
  return res.data;
};

export const updateProperty = async (id: string, data: Property) => {
  const res = await axiosInstance.put(`${propertyBaseUrl}/${id}`, data);
  return res.data;
};

export const deleteProperty = async (id: string) => {
  const res = await axiosInstance.delete(`${propertyBaseUrl}/${id}`);
  return res.data;
};
