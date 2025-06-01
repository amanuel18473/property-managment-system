import { Minus, Plus, Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import ImageWithFallback from "@/components/shared/image-with-fallback";
import { addDays, differenceInHours } from "date-fns";
import { useRemoveCartItem, useUpdateCartItem } from "@/hooks/useCart";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import type { CartItem } from "@/types/cart.type";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-ET", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function CartItem({ item }: { item: CartItem }) {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 5),
  });

  const {
    mutateAsync: removeCartItem,
    isPending: isRemoving,
    isError: isRemoveError,
    error: removeError,
  } = useRemoveCartItem();

  const {
    mutateAsync: updateCartItem,
    isPending: isUpdating,
    isError: isUpdateError,
    error: updateError,
  } = useUpdateCartItem();

  const handleRemoveItem = async (item) => {
    try {
      await removeCartItem(item.id);
      toast.success("Item removed", {
        description: item.name + "item removed from cart successfully",
      });
    } catch (error) {
      console.error("Failed to remove cart item:", error);
      toast.error("Removal failed", {
        description: "Could not remove item from cart",
      });
    }
  };

  const handleQuantityChange = async (item: CartItem, newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > item.machinery.quantity) {
      toast.error("Invalid quantity", {
        description: `Quantity must be between 1 and ${item.machinery.quantity}`,
      });
      return;
    }

    const res = await updateCartItem({
      itemId: item.id + 11,
      quantity: newQuantity,
      startDate: date?.from?.toISOString(),
      endDate: date?.to?.toISOString(),
    });
    console.log("updateCartItem response", res);
  };

  const validateDateRange = () => {
    if (!date || !date.from || !date.to) {
      toast.error("Please select rental dates", {
        description:
          "Please select rental dates for all rental items. The minimum rental period is 100 hours.",
      });
      return false;
    }

    const hours = differenceInHours(date.to, date.from);
    if (hours < 100) {
      toast.error("Minimum rental period is 100 hours", {
        description:
          "Please select rental dates for all rental items. The minimum rental period is 100 hours.",
      });
      return false;
    }
  };

  const handleDateChange = async (range: DateRange | undefined) => {
    setDate(range);

    if (range?.from && range?.to) {
      const hours = differenceInHours(range.to, range.from);

      if (hours >= 100) {
        try {
          await updateCartItem({
            itemId: item.id,
            quantity: item.quantity,
            startDate: range.from.toISOString(),
            endDate: range.to.toISOString(),
          });

          toast.success("Rental dates updated", {
            description: `Rental period: ${hours} hours`,
          });
        } catch (error) {
          console.error("Failed to update dates:", error);
          toast.error("Date update failed", {
            description: "Could not update rental dates",
          });
        }
      }
    }
  };

  const getRentalHours = () => {
    if (!date?.from || !date?.to) return 0;
    return differenceInHours(date.to, date.from);
  };

  const calculateRentalPrice = () => {
    if (
      !(item.machinery.availabilityType == "Rent") ||
      !date?.from ||
      !date?.to
    ) {
      return item.totalPrice;
    }
    const hours = getRentalHours();
    return (item.unitPrice * hours * item.quantity) / 24; // Assuming daily rates
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 border-b last:border-b-0"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 sm:gap-6 items-center rounded-xl bg-card p-4 hover:bg-accent/5 transition-colors border  hover:border-primary/20">
        <div className="w-full sm:col-span-1 flex justify-center">
          <ImageWithFallback
            width={1000}
            height={1000}
            src={item.machinery.imageUrls[0]}
            alt={item.machinery.name}
            className="object-contain  transition-transform group-hover:scale-110"
          />
        </div>

        <div className="w-full sm:col-span-4 text-center sm:text-left space-y-2">
          <h3 className="font-bold text-lg">{item.machinery.name}</h3>
          <div className="text-xs text-muted-foreground space-y-2">
            <div className="flex items-center justify-center sm:justify-start gap-1.5 flex-wrap">
              <Badge variant="outline" className="px-1.5 py-0.5 text-[10px]">
                {item.machinery.brand}
              </Badge>
              <Badge variant="outline" className="px-1.5 py-0.5 text-[10px]">
                {item.machinery.model}
              </Badge>
              <Badge variant="outline" className="px-1.5 py-0.5 text-[10px]">
                {item.machinery.condition}
              </Badge>
              <Badge
                variant={
                  item.machinery.availabilityType === "Rent"
                    ? "secondary"
                    : "outline"
                }
                className="px-1.5 py-0.5 text-[10px]"
              >
                {item.machinery.availabilityType}
              </Badge>
            </div>
            {item.machinery.availabilityType === "Rent" && (
              <div className="mt-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs gap-1 w-full"
                    >
                      <Calendar className="h-3 w-3" />
                      Select Rental Dates
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <DatePickerWithRange date={date} setDate={setDate} />
                  </PopoverContent>
                </Popover>

                {date?.from && date?.to && (
                  <div className="text-xs mt-1">
                    <span className="font-medium">Rental period: </span>
                    {date.from.toLocaleDateString()} to{" "}
                    {date.to?.toLocaleDateString()}
                    <span className="block text-xs">
                      ({differenceInHours(date.to, date.from)} hours)
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="w-full sm:col-span-2 flex items-center justify-center">
          <div className="flex items-center justify-between border rounded-lg overflow-hidden w-32 hover:border-primary/50 transition-colors">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(item, item.quantity - 1)}
              className="h-8 w-8 rounded-none hover:bg-primary/10"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="font-medium text-center w-12">
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-none hover:bg-primary/10"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <div className="sm:col-span-2 text-center font-medium text-muted-foreground hidden sm:block">
          {formatCurrency(item.unitPrice)} Birr
        </div>

        <div className="w-full self-center justify-self-end flex flex-col sm:col-span-3 text-center font-bold text-primary">
          {formatCurrency(item.totalPrice)} Birr
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleRemoveItem(item)}
            className="text-destructive justify-self-end hover:text-destructive/90 hover:bg-destructive/10 p-0 h-8 w-full sm:w-auto"
          >
            <Trash2 className="h-4 w-4 mr-1.5" />
            Remove
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
