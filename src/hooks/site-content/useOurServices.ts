"use client";

import {
  createOurSevice,
  deleteOurSevice,
  getOurSeviceById,
  getOurSevices,
  updateOurSevice,
} from "@/services/site-content/ourService-service";
import { OurService } from "@/types/site-content/our-service.type";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// 🔍 All
export const useOurService = () => {
  return useQuery({
    queryKey: ["our-service"],
    queryFn: getOurSevices,
  });
};

// 🔍 Single
export const useOurServiceItem = (id: string) => {
  return useQuery({
    queryKey: ["our-service", id],
    queryFn: () => getOurSeviceById(id),
    enabled: !!id,
  });
};

// ➕ Create
export const useCreateOurService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createOurSevice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["our-service"] });
    },
  });
};

// ✏️ Update
export const useUpdateOurService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: OurService }) =>
      updateOurSevice(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["our-service"] });
    },
  });
};

// ❌ Delete
export const useDeleteOurService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteOurSevice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["our-service"] });
    },
  });
};
