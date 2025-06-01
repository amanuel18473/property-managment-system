"use client";

import React, { useState } from "react";
import { BookmarkIcon, ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { slugify } from "@/lib/slugify";
import {
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Tooltip,
} from "@radix-ui/react-tooltip";
import { useAddToCart } from "@/hooks/useCart";
import { toast } from "sonner";

interface ItemActionsProps {
  id: string;
  name: string;
}

export function ItemActions({ id, name }: ItemActionsProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const {
    mutateAsync: addToCart,
    isPending,
    isSuccess,
    isError,
    error,
    data,
    reset,
    isPaused,
  } = useAddToCart();

  const handleAdd = () => {
    setIsAddedToCart(true);

    addToCart(
      {
        machineryId: id,
        quantity: 1,
      },
      {
        onSuccess: () => {
          toast.success("Item added to cart");
        },
        onError: (err) => {
          console.log("addToCart error", err);
          toast.error("Failed to add item to cart");
        },
      }
    );
  };

  if (isError) {
    toast.error("Failed to add item to cart");
  }
  if (error) {
    toast.error("Failed to add item to cart");
  }

  return (
    <div className="flex justify-between items-center mt-4">
      <div className="flex space-x-3">
        <TooltipProvider>
          <Tooltip delayDuration={200}>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className={cn(
                  "rounded-full transition-all duration-300",
                  isBookmarked
                    ? "bg-blue-50 border-blue-200 hover:bg-blue-100"
                    : "border-gray-300 hover:bg-gray-100"
                )}
                onClick={() => setIsBookmarked(!isBookmarked)}
                aria-label={
                  isBookmarked ? "Remove from bookmarks" : "Add to bookmarks"
                }
              >
                <BookmarkIcon
                  className={cn(
                    "h-4 w-4 transition-colors",
                    isBookmarked
                      ? "text-blue-600 fill-blue-600"
                      : "text-gray-600"
                  )}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
              sideOffset={5}
            >
              <p>
                {isBookmarked ? "Remove from bookmarks" : "Add to bookmarks"}
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        <TooltipProvider>
          <Tooltip delayDuration={200}>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                onClick={handleAdd}
                size="icon"
                aria-label="Add to cart"
                disabled={isPending}
                className="rounded-full border-gray-300 transition-all duration-300 hover:bg-orange-50 hover:border-orange-200"
              >
                <ShoppingCart className="h-4 w-4 text-gray-600 group-hover:text-orange-600 transition-colors" />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              className="bg-gray-900 text-white px-3 py-1.5 rounded-md text-sm font-medium shadow-lg"
              sideOffset={5}
            >
              <p>Add to cart</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="relative group">
        <Link
          href={`/machinery/${id}`}
          as={`/machinery/${slugify(name)}-${id}`}
          className="text-sm lg:text-base bg-primary-yellow/80 hover:bg-primary-yellow text-black font-medium rounded-full px-5 py-2 shadow-md transition-all duration-300 flex items-center"
        >
          View Detail
          <ArrowRight className="ml-1.5 h-3.5 w-3.5 opacity-70" />
        </Link>
      </div>
    </div>
  );
}
