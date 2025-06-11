"use client";

import {
  createFaq,
  deleteFaq,
  getFaqById,
  getFaqs,
  updateFaq,
} from "@/services/site-content/faqs-service";
import { Faq } from "@/types/site-content/faq.type";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useFaqs = () => {
  return useQuery({
    queryKey: ["faqs"],
    queryFn: getFaqs,
  });
};

export const useFaq = (id: string) => {
  return useQuery({
    queryKey: ["faqs", id],
    queryFn: () => getFaqById(id),
    enabled: !!id,
  });
};

export const useCreateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createFaq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};

export const useUpdateFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Faq }) =>
      updateFaq(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};

export const useDeleteFaq = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteFaq,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
};
