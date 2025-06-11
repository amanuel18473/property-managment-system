import axiosInstance from "@/lib/axios-instance";
import { StatItem } from "@/types/site-content/stats.type";

// 🔍 Get all stats
export const getStats = async (): Promise<StatItem[]> => {
  const res = await axiosInstance.get("/stats");
  return res.data;
};

// 🔍 Get one stat
export const getStatById = async (id: string): Promise<StatItem> => {
  const res = await axiosInstance.get(`/stats/${id}`);
  return res.data;
};

// ➕ Create a stat
export const createStat = async (item: StatItem): Promise<StatItem> => {
  const res = await axiosInstance.post("/stats", item);
  return res.data;
};

// ✏️ Update a stat
export const updateStat = async (
  id: string,
  item: StatItem
): Promise<StatItem> => {
  const res = await axiosInstance.put(`/stats/${id}`, item);
  return res.data;
};

// ❌ Delete a stat
export const deleteStat = async (id: string): Promise<{ message: string }> => {
  const res = await axiosInstance.delete(`/stats/${id}`);
  return res.data;
};
