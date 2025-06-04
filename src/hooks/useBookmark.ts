import axiosInstance from "@/lib/axios-instance";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAllBookmarks = () => {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: async () => {
      const response = await axiosInstance("/bookmarks");
      return response.data;
    },
  });
};

export const useAddToBookmark = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      type,
    }: {
      id: string;
      type: "Machinery" | "Property";
    }) => {
      const response = await axiosInstance.post("/bookmark", {
        item: id,
        itemType: type,
      });
      return response.data;
    },
    onMutate: async ({ id, type }) => {
      await queryClient.cancelQueries({ queryKey: ["bookmarks"] });

      const previousBookmarks = queryClient.getQueryData<any[]>(["bookmarks"]);

      queryClient.setQueryData<any[]>(["bookmarks"], (old) => [
        ...(old || []),
        { id, type },
      ]);

      return { previousBookmarks };
    },
    onError: (err, variables, context) => {
      if (context?.previousBookmarks) {
        queryClient.setQueryData(["bookmarks"], context.previousBookmarks);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
};

export const useRemoveFromBookmark = () => {
  const queryClient = useQueryClient();

  const res = useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosInstance.delete(`/bookmark/${id}`);
      return response.data;
    },
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["bookmarks"] });

      const previousBookmarks = queryClient.getQueryData<any[]>(["bookmarks"]);

      queryClient.setQueryData<any[]>(["bookmarks"], (old) =>
        (old || []).filter((bookmark) => bookmark.id !== id)
      );

      return { previousBookmarks };
    },
    onError: (err, id, context) => {
      if (context?.previousBookmarks) {
        queryClient.setQueryData(["bookmarks"], context.previousBookmarks);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });

  return res;
};
