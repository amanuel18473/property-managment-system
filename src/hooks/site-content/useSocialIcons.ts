import {
  getSocialIcons,
  createSocialIcon,
  updateSocialIcon,
  deleteSocialIcon,
} from "@/services/site-content/social-icons-service";
import { SocialIcon } from "@/types/site-content/social-icons.type";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useSocialIcons = (type: "machinery" | "property") =>
  useQuery({
    queryKey: ["social-icons", type],
    queryFn: () => getSocialIcons(type),
  });

export const useCreateSocialIcon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createSocialIcon,
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["social-icons", variables.type],
      });
    },
  });
};

export const useUpdateSocialIcon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: SocialIcon }) =>
      updateSocialIcon(id, data),
    onSuccess: (_, { data }) => {
      queryClient.invalidateQueries({ queryKey: ["social-icons", data.type] });
    },
  });
};

export const useDeleteSocialIcon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteSocialIcon,
    onSuccess: (_, id, context) => {
      queryClient.invalidateQueries({ queryKey: ["social-icons"] });
    },
  });
};
