import axiosInstance from "@/lib/axios-instance";
import { OurService } from "@/types/site-content/our-service.type";

// ✅ Get all items
export const getOurSevices = async (): Promise<OurService[]> => {
  const res = await axiosInstance.get("/why-choose-us");
  return res.data;
};

// ✅ Get single item
export const getOurSeviceById = async (id: string): Promise<OurService> => {
  const res = await axiosInstance.get(`/why-choose-us/${id}`);
  return res.data;
};

// ✅ Create
export const createOurSevice = async (
  item: OurService
): Promise<OurService> => {
  const res = await axiosInstance.post("/why-choose-us", item);
  return res.data;
};

// ✅ Update
export const updateOurSevice = async (
  id: string,
  item: OurService
): Promise<OurService> => {
  const res = await axiosInstance.put(`/why-choose-us/${id}`, item);
  return res.data;
};

// ✅ Delete
export const deleteOurSevice = async (
  id: string
): Promise<{ message: string }> => {
  const res = await axiosInstance.delete(`/why-choose-us/${id}`);
  return res.data;
};
