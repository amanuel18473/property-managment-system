// services/machineryService.ts
import axiosInstance from "@/lib/axios-instance";
import { MachineryItem } from "@/types/machinery.interface";

// ** ==== fetch all machineries ==== */
export const getAllMachinery = async (): Promise<MachineryItem[]> => {
  const res = await axiosInstance.get("/machinery");
  return res.data;
};

// ** ==== fetch a single machinery ==== */
export const getMachineryById = async (id: string): Promise<MachineryItem> => {
  const res = await axiosInstance.get(`/machinery/${id}`);
  return res.data;
};

// ** ==== create a new machinery ==== */
export const createMachinery = async (
  data: MachineryItem
): Promise<MachineryItem> => {
  const res = await axiosInstance.post("/machinery", data);
  return res.data;
};

// ** ==== update a machinery ==== */
export const updateMachinery = async ({
  id,
  data,
}: {
  id: string;
  data: Partial<MachineryItem>;
}): Promise<MachineryItem> => {
  const res = await axiosInstance.put(`/machinery/${id}`, data);
  return res.data;
};

// ** ==== delete a machinery ==== */
export const deleteMachinery = async (id: string): Promise<void> => {
  const res = await axiosInstance.delete(`/machinery/${id}`);
  return res.data;
};
