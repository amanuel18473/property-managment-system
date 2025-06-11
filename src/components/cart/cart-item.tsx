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
import { differenceInHours, format } from "date-fns";
import { useRemoveCartItem, useUpdateCartItem } from "@/hooks/useCart";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { DateRange } from "react-day-picker";
import type { CartItem } from "@/types/cart.type";

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-ET", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function CartItem({ item }: { item: CartItem }) {
  const [date, setDate] = useState<DateRange | undefined>(() => {
    if (item.machinery.availabilityType === "Rent") {
      if (item.startDate && item.endDate) {
        return {
          from: new Date(item.startDate),
          to: new Date(item.endDate),
        };
      }
    }
    return undefined;
  });

  const [quantity, setQuantity] = useState(item.quantity);
  const [debouncedQuantity, setDebouncedQuantity] = useState(item.quantity);

  const { mutateAsync: removeCartItem, isPending: isRemoving } =
    useRemoveCartItem();

  const { mutateAsync: updateCartItem, isPending: isUpdating } =
    useUpdateCartItem();

  useEffect(() => {
    setQuantity(item.quantity);
    setDebouncedQuantity(item.quantity);
  }, [item.quantity]);

  // Debounce logic for quantity
  useEffect(() => {
    const handler = setTimeout(() => {
      if (debouncedQuantity !== item.quantity) {
        handleQuantityUpdate(debouncedQuantity);
      }
    }, 500); // 500ms debounce

    return () => {
      clearTimeout(handler);
    };
  }, [debouncedQuantity]);

  useEffect(() => {
    if (
      item.machinery.availabilityType === "Rent" &&
      item.startDate &&
      item.endDate
    ) {
      const startDate = new Date(item.startDate);
      const endDate = new Date(item.endDate);

      setDate({
        from: startDate,
        to: endDate,
      });
    }
  }, [item.startDate, item.endDate, item.machinery.availabilityType]);

  const handleRemoveItem = async () => {
    try {
      await removeCartItem(item.id);
      toast.success("Item removed", {
        description: `${item.machinery.name} removed from cart successfully`,
      });
    } catch (error) {
      console.error("Failed to remove cart item:", error);
      toast.error("Removal failed", {
        description: "Could not remove item from cart",
      });
    }
  };

  const handleQuantityUpdate = async (newQuantity: number) => {
    if (newQuantity < 1 || newQuantity > item.machinery.quantity) {
      toast.error("Invalid quantity", {
        description: `Quantity must be between 1 and ${item.machinery.quantity}`,
      });
      // Reset quantity to previous valid value
      setQuantity(item.quantity);
      setDebouncedQuantity(item.quantity);
      return;
    }

    try {
      await updateCartItem({
        itemId: item.id,
        quantity: newQuantity,
        startDate: date?.from?.toISOString(),
        endDate: date?.to?.toISOString(),
      });
    } catch (error: any) {
      console.error("Failed to update quantity:", error);
      // Reset quantity to previous valid value
      setQuantity(item.quantity);
      setDebouncedQuantity(item.quantity);

      // Handle specific error cases
      if (error?.response?.status === 400) {
        toast.error("Invalid update", {
          description:
            error.response?.data?.message ||
            "Could not update item quantity. Please try again.",
        });
      } else {
        toast.error("Update failed", {
          description:
            "Could not update item quantity. Please try again later.",
        });
      }
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= item.machinery.quantity) {
      setQuantity(newQty);
      setDebouncedQuantity(newQty);
    } else {
      // Show error toast if trying to set invalid quantity
      toast.error("Invalid quantity", {
        description: `Quantity must be between 1 and ${item.machinery.quantity}`,
      });
    }
  };

 

  const validateDateRange = (range: DateRange | undefined): boolean => {
    if (!range || !range.from || !range.to) {
      toast.error("Please select rental dates", {
        description:
          "Both start and end dates are required for rental items. Minimum rental period is 100 hours.",
      });
      return false;
    }

    const hours = differenceInHours(range.to, range.from);
    if (hours < 100) {
      toast.error("Minimum rental period is 100 hours", {
        description: `Selected period is ${hours} hours. Please select at least 100 hours (about 4 days).`,
      });
      // !TODO: consider changing this value on future update  */
      return false;
    }

    if (range.from < new Date()) {
      toast.error("Invalid start date", {
        description: "Start date cannot be in the past.",
      });
      return false;
    }

    return true;
  };

  const handleDateChange = (
    value:
      | DateRange
      | undefined
      | ((prev: DateRange | undefined) => DateRange | undefined)
  ) => {
    if (typeof value === "function") {
      setDate(value);
    } else {
      setDate(value);
      if (value) {
        handleDateUpdate(value);
      }
    }
  };

  const handleDateUpdate = async (range: DateRange | undefined) => {
    if (!range) return;

    if (!validateDateRange(range)) {
      return;
    }

    try {
      await updateCartItem({
        itemId: item.id,
        quantity: item.quantity,
        startDate: range.from!.toISOString(),
        endDate: range.to!.toISOString(),
      });

      const hours = differenceInHours(range.to!, range.from!);
      const days = Math.ceil(hours / 24);

      toast.success("Rental dates updated", {
        description: `Rental period: ${days} days (${hours} hours)`,
      });
    } catch (error) {
      console.error("Failed to update dates:", error);
      toast.error("Date update failed", {
        description: "Could not update rental dates",
      });
    }
  };

  const getRentalHours = (): number => {
    if (!date?.from || !date?.to) return 0;
    return Math.max(0, differenceInHours(date.to, date.from));
  };

  const getRentalDays = (): number => {
    const hours = getRentalHours();
    return Math.ceil(hours / 24);
  };

  const formatDateRange = (): string => {
    if (!date?.from || !date?.to) return "Select dates";

    return `${format(date.from, "MMM dd")} - ${format(
      date.to,
      "MMM dd, yyyy"
    )} `;
  };

  const isRentalItem = item.machinery.availabilityType === "Rent";

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="p-4 border-b last:border-b-0"
    >
      <div className="flex flex-col sm:grid sm:grid-cols-13 gap-4 sm:gap-6 items-center rounded-xl bg-card p-4 hover:bg-accent/5 transition-colors border hover:border-primary/20">
        <div className="w-full sm:col-span-2 flex justify-center">
          <ImageWithFallback
            width={1000}
            height={1000}
            src={item.machinery.imageUrls[0].url}
            alt={item.machinery.name}
            className="object-contain transition-transform group-hover:scale-110"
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
                variant={isRentalItem ? "secondary" : "outline"}
                className="px-1.5 py-0.5 text-[10px]"
              >
                {item.machinery.availabilityType}
              </Badge>
            </div>

            {isRentalItem && (
              <div className="mt-2 space-y-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-xs gap-1 w-full justify-start"
                    >
                      <Calendar className="h-3 w-3" />
                      {formatDateRange()}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <DatePickerWithRange
                      date={date}
                      setDate={handleDateChange}
                    />
                  </PopoverContent>
                </Popover>

                {date?.from && date?.to && getRentalHours() >= 100 && (
                  <div className="text-xs bg-green-50 border border-green-200 rounded p-2">
                    <div className="font-medium text-green-800">
                      Rental Period: {getRentalDays()} days → {getRentalHours()}{" "}
                      hrs
                    </div>
                  </div>
                )}

                {date?.from && date?.to && getRentalHours() < 100 && (
                  <div className="text-xs bg-amber-50 border border-amber-200 rounded p-2">
                    <div className="font-medium text-amber-800">
                      Minimum 100 hours required
                    </div>
                    <div className="text-amber-600">
                      Current: {getRentalHours()} hours
                    </div>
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
              onClick={() => handleQuantityChange(-1)}
              disabled={isUpdating || quantity <= 1}
              className="h-8 w-8 rounded-none hover:bg-primary/10"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="font-medium text-center w-12">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleQuantityChange(1)}
              disabled={isUpdating || quantity >= item.machinery.quantity}
              className="h-8 w-8 rounded-none hover:bg-primary/10"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
        </div>

        <div className="sm:col-span-2 text-center font-medium text-muted-foreground hidden sm:block">
          <div>{formatCurrency(Number(item.machinery.price))} Birr</div>
          {isRentalItem && (
            <div className="text-xs text-muted-foreground">per 100 hour</div>
          )}
        </div>

        <div className="w-full self-center justify-self-end flex flex-col sm:col-span-3 text-center font-bold text-primary">
          <div className="text-lg">
            {formatCurrency(Number(item.totalPrice))} Birr
          </div>
          {isRentalItem && getRentalDays() > 0 && (
            <div className="text-xs text-muted-foreground">
              {getRentalDays()} days × {item.quantity} units
            </div>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleRemoveItem}
            disabled={isRemoving}
            className="text-destructive justify-self-end hover:text-destructive/90 hover:bg-destructive/10 p-0 h-8 w-full sm:w-auto mt-2"
          >
            <Trash2 className="h-4 w-4 mr-1.5" />
            {isRemoving ? "Removing..." : "Remove"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
