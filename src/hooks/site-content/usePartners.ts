"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getPartners,
  getPartnerById,
  createPartner,
  updatePartner,
  deletePartner,
} from "@/services/site-content/partners-service";
import { Partner } from "@/types/site-content/partners.type";

// 🔍 All partners
export const usePartners = () => {
  return useQuery({
    queryKey: ["partners"],
    queryFn: getPartners,
  });
};

// 🔍 One partner by ID
export const usePartner = (id: string) => {
  return useQuery({
    queryKey: ["partners", id],
    queryFn: () => getPartnerById(id),
    enabled: !!id,
  });
};

// ➕ Create partner
export const useCreatePartner = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPartner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partners"] });
    },
  });
};

// ✏️ Update partner
export const useUpdatePartner = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partner }) =>
      updatePartner(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partners"] });
    },
  });
};

// ❌ Delete partner
export const useDeletePartner = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deletePartner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partners"] });
    },
  });
};
