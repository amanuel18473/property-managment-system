import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { format } from "date-fns";
import { useCreateBooking } from "@/hooks/bookings/useBookings";
import { Property } from "@/types/property.type";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
}

const DatePickerWithCalendar = ({ 
  selected, 
  onChange, 
  className 
}: { 
  selected: Date | null
  onChange: (date: Date | null) => void
  className?: string
}) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className={cn(
            "w-full justify-start text-left font-normal",
            !selected && "text-muted-foreground",
            className
          )}
        >
          <CalendarIcon className="mr-2 h-4 w-4" />
          {selected ? format(selected, "PPP") : <span>Pick a date</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selected || undefined}
          onSelect={onChange}
          initialFocus
          required
        />
      </PopoverContent>
    </Popover>
  )
}

export const BookingModal = ({
  isOpen,
  onClose,
  property,
}: BookingModalProps) => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const { mutate: createBooking, isPending } = useCreateBooking();

  const handleBooking = () => {
    if (!property) return;

    const bookingData = {
      property: property.id,
      categoryType: "house",
      propertyStatus: property.propertyStatus as "Rent" | "Sell",
      ...((property.propertyStatus === "Rent" ||
        property.propertyStatus === "Rented") && {
        startDate: startDate ? format(startDate, "yyyy-MM-dd") : undefined,
        endDate: endDate ? format(endDate, "yyyy-MM-dd") : undefined,
      }),
    };

    createBooking(bookingData, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  // Get the minimum date for booking
  const getMinDate = () => {
    if (property.bookingStatus?.bookerStatus?.endDate) {
      const currentBookingEnd = new Date(
        property.bookingStatus.bookerStatus.endDate
      );
      return currentBookingEnd > new Date() ? currentBookingEnd : new Date();
    }
    return new Date();
  };

  const handleStartDateSelect = (date: Date | null) => {
    setStartDate(date);
    // If end date is before new start date, reset it
    if (endDate && date && endDate < date) {
      setEndDate(null);
    }
  };

  const handleEndDateSelect = (date: Date | null) => {
    setEndDate(date);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book Property</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {property.propertyStatus === "Rent" ||
          property.propertyStatus === "Rented" ? (
            <>
              <div className="space-y-2">
                <h4 className="font-medium">Start Date</h4>
                <DatePickerWithCalendar
                  selected={startDate}
                  onChange={handleStartDateSelect}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div className="space-y-2">
                <h4 className="font-medium">End Date</h4>
                <DatePickerWithCalendar
                  selected={endDate}
                  onChange={handleEndDateSelect}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              {property.bookingStatus?.bookerStatus?.endDate && (
                <p className="text-sm text-gray-600">
                  Current booking ends on{" "}
                  {new Date(
                    property.bookingStatus.bookerStatus.endDate
                  ).toLocaleDateString()}
                </p>
              )}
            </>
          ) : (
            <p className="text-center text-gray-600">
              This property is for sale. Click confirm to proceed with the
              purchase.
            </p>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleBooking}
            disabled={
              isPending ||
              ((property.propertyStatus === "Rent" ||
                property.propertyStatus === "Rented") &&
                (!startDate || !endDate))
            }
          >
            {isPending ? "Processing..." : "Confirm"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
