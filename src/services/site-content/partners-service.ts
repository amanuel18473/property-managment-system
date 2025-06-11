import axiosInstance from "@/lib/axios-instance";
import { Partner } from "@/types/site-content/partners.type";

// ✅ Get all partners
export const getPartners = async (): Promise<Partner[]> => {
  const res = await axiosInstance.get("/partners");
  return res.data;
};

// ✅ Get a single partner by ID
export const getPartnerById = async (id: string): Promise<Partner> => {
  const res = await axiosInstance.get(`/partners/${id}`);
  return res.data;
};

// ✅ Create a partner
export const createPartner = async (partner: Partner): Promise<Partner> => {
  const res = await axiosInstance.post("/partners", partner);
  return res.data;
};

// ✅ Update a partner
export const updatePartner = async (
  id: string,
  partner: Partner
): Promise<Partner> => {
  const res = await axiosInstance.put(`/partners/${id}`, partner);
  return res.data;
};

// ✅ Delete a partner
export const deletePartner = async (
  id: string
): Promise<{ message: string }> => {
  const res = await axiosInstance.delete(`/partners/${id}`);
  return res.data;
};
