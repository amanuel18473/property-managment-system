"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getStats,
  getStatById,
  createStat,
  updateStat,
  deleteStat,
  StatItem,
} from "@/services/site-content/stats-service";

// 📊 All stats
export const useStats = () => {
  return useQuery({
    queryKey: ["stats"],
    queryFn: getStats,
  });
};

// 📊 One stat
export const useStat = (id: string) => {
  return useQuery({
    queryKey: ["stats", id],
    queryFn: () => getStatById(id),
    enabled: !!id,
  });
};

// ➕ Create
export const useCreateStat = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createStat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

// ✏️ Update
export const useUpdateStat = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: StatItem }) =>
      updateStat(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

// ❌ Delete
export const useDeleteStat = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteStat,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};
