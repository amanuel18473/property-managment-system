import axiosInstance from "@/lib/axios-instance";

// ** ====should be in a separate file ====
type Property = {
  id: string;
  title: string;
  type: string;
  status: string;
  price: number;
  currency: string;
  rooms?: {
    total: number;
    bedrooms: number;
    bathrooms: number;
  };
  area: {
    value: number;
    unit: string;
  };
  agency: {
    id: string;
    name: string;
    contact: {
      phone: string;
      email: string;
    };
  };
  description: string;
  address: {
    street: string;
    city: string;
    country: string;
  };
  additionalFeatures: string[];
  location: {
    latitude: number;
    longitude: number;
  };
};

const propertyBaseUrl: string = "/properties";

//** ====fetch all properties ==== */
export const getAllProperties = async (): Promise<Property[]> => {
  const res = await axiosInstance.get(propertyBaseUrl);
  return res.data;
};

//** ====fetch a single property ==== */
export const getPropertyById = async (id: string): Promise<Property> => {
  const res = await axiosInstance.get(`${propertyBaseUrl}/${id}`);
  return res.data;
};

//** ====create a new property ==== */
export const createProperty = async (data: Property) => {
  const res = await axiosInstance.post(propertyBaseUrl, data);
  return res.data;
};

//** ====update a property ==== */
export const updateProperty = async (id: string, data: Property) => {
  const res = await axiosInstance.put(`${propertyBaseUrl}/${id}`, data);
  return res.data;
};

//** ====delete a property ==== */
export const deleteProperty = async (id: string) => {
  const res = await axiosInstance.delete(`${propertyBaseUrl}/${id}`);
  return res.data;
};
