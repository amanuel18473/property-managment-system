import axiosInstance from "@/lib/axios-instance";
import { BookmarkResponse } from "@/types/bookmark.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAllBookmarks = () => {
  return useQuery({
    queryKey: ["bookmarks"],
    queryFn: async (): Promise<BookmarkResponse> => {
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

    onMutate: async (newBookmark) => {
      await queryClient.cancelQueries({ queryKey: ["bookmarks"] });

      const previousBookmarks = queryClient.getQueryData<BookmarkResponse>([
        "bookmarks",
      ]);

      queryClient.setQueryData<BookmarkResponse>(["bookmarks"], (old) => {
        if (!old) return old;

        const optimisticBookmark = {
          _id: newBookmark.id,
          id: newBookmark.id,
          user: "me",
          itemType: newBookmark.type,
          item: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          __v: 0,
        };

        return {
          ...old,
          data: [...old.data, optimisticBookmark],
        };
      });

      return { previousBookmarks };
    },

    onError: (_err, _newBookmark, context) => {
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

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axiosInstance.delete(`/bookmark/${id}`);
      return response.data;
    },

    onMutate: async (idToRemove) => {
      await queryClient.cancelQueries({ queryKey: ["bookmarks"] });

      const previousBookmarks = queryClient.getQueryData<BookmarkResponse>([
        "bookmarks",
      ]);

      queryClient.setQueryData<BookmarkResponse>(["bookmarks"], (old) => {
        if (!old) return old;

        return {
          ...old,
          data: old.data.filter((bookmark) => bookmark._id !== idToRemove),
        };
      });

      return { previousBookmarks };
    },

    onError: (_err, _id, context) => {
      if (context?.previousBookmarks) {
        queryClient.setQueryData(["bookmarks"], context.previousBookmarks);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
};
