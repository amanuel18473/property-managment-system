"use client";

import React, { useState } from "react";
import { BookmarkIcon, ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { slugify } from "@/lib/slugify";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@radix-ui/react-tooltip";
import { useAddToCart } from "@/hooks/useCart";
import { toast } from "sonner";
import { AxiosError } from "axios";
import { handleApiError } from "@/lib/handleApiError";
import { useBookmarkToggle } from "@/hooks/useBookmarkToggle";

interface ItemActionsProps {
  id: string;
  name: string;
  isBookmarked: boolean;
  isAddedToCart: boolean;
}

export function ItemActions({
  id,
  name,
  isAddedToCart,
  isBookmarked,
}: ItemActionsProps) {
  const [isAddedToCartState, setIsAddedToCartState] = useState(isAddedToCart);
  const { toggleBookmark, isBookmarkedState } = useBookmarkToggle({
    type: "Machinery",
    id: id,
    initialBookmarked: isBookmarked,
  });

  const { mutateAsync: addToCart } = useAddToCart();

  const handleAddToCart = async () => {
    if (isAddedToCartState) {
      toast.info("Already in cart!");
      return;
    }

    try {
      await addToCart({ machineryId: id, quantity: 1 });
      setIsAddedToCartState(true);
      toast.success("Item added to cart!");
    } catch (err) {
      setIsAddedToCartState(false);
      const error = err as AxiosError;
      handleApiError(error);
    }
  };
  return (
    <div className="flex justify-between items-center mt-4">
      {/* Bookmark + Add to Cart */}
      <div className="flex space-x-3">
        {/* Bookmark Button */}
        <TooltipProvider>
          <Tooltip key={"add-to-bookmark"} delayDuration={200}>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={toggleBookmark}
                aria-label={
                  isBookmarkedState
                    ? "Remove from bookmarks"
                    : "Add to bookmarks"
                }
                className={cn(
                  "rounded-full transition-all duration-300 relative",
                  isBookmarked
                    ? "bg-blue-50 border-blue-200 hover:bg-blue-100"
                    : "border-gray-300 hover:bg-gray-100"
                )}
              >
                <BookmarkIcon
                  className={cn(
                    "h-4 w-4 transition-all",
                    isBookmarkedState
                      ? "text-primary-yellow fill-primary-yellow"
                      : "text-gray-600"
                  )}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
              sideOffset={5}
            >
              {isBookmarkedState ? "Remove from bookmarks" : "Add to bookmarks"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {/* Add to Cart Button */}
        <TooltipProvider>
          <Tooltip key={"add-to-cart"} delayDuration={200}>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={() => handleAddToCart()}
                aria-label={
                  isAddedToCartState ? "Added to cart" : "Add to cart"
                }
                className={cn(
                  "rounded-full border transition-all duration-300 group relative overflow-hidden",
                  isAddedToCartState
                    ? "bg-indigo-50 border-red-500 hover:bg-stone-300"
                    : "bg-white border-slate-300 hover:bg-slate-50 hover:border-slate-400"
                )}
              >
                <ShoppingCart
                  className={cn(
                    "h-4 w-4 transition-colors duration-300",
                    isAddedToCartState
                      ? "text-primary-yellow fill-primary-yellow"
                      : "text-slate-600 group-hover:text-indigo-500"
                  )}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
              sideOffset={5}
            >
              {isAddedToCartState ? "Already in cart!" : "Add to cart"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Link
        href={`/machinery/${id}`}
        as={`/machinery/${slugify(name)}-${id}`}
        className="group flex items-center text-sm lg:text-base bg-primary-yellow/80 hover:bg-primary-yellow text-black font-medium rounded-full px-5 py-2 shadow-md transition-all duration-300 transform hover:translate-x-1"
      >
        View Detail
        <ArrowRight className="ml-1.5 h-3.5 w-3.5 opacity-70 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}
