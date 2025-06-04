import { useState, useCallback } from "react";
import { useAddToBookmark, useRemoveFromBookmark } from "./useBookmark";
import { toast } from "sonner";
import { handleApiError } from "@/lib/handleApiError";

interface UseBookmarkToggleOptions {
  id: string;
  type: "Machinery" | "Property";
  initialBookmarked: boolean;
}

export function useBookmarkToggle({
  id,
  type,
  initialBookmarked,
}: UseBookmarkToggleOptions) {
  const [isBookmarkedState, setIsBookmarkedState] = useState(initialBookmarked);

  const { mutateAsync: addToBookmark } = useAddToBookmark();
  const { mutateAsync: removeFromBookmark } = useRemoveFromBookmark();

  const toggleBookmark = useCallback(async () => {
    try {
      const nextState = !isBookmarkedState;
      setIsBookmarkedState(nextState);

      if (nextState) {
        await addToBookmark({ id, type });
        toast.success("Added to bookmarks");
      } else {
        await removeFromBookmark(id);
        toast.success("Removed from bookmarks");
      }
    } catch (err) {
      setIsBookmarkedState((prev) => !prev);
      handleApiError(err);
    }
  }, [isBookmarkedState, addToBookmark, removeFromBookmark, id, type]);

  return {
    isBookmarkedState,
    toggleBookmark,
  };
}
