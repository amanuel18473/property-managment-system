import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query";
import { createBooking, BookingPayload, getBookings, getBookingById, approveBooking, cancelBooking } from "@/services/booking-service";
import { toast } from "sonner";
import { isAxiosError } from "axios";
import { useRouter } from "next/navigation";

export const useGetBookings = () => {
  return useQuery({
    queryKey: ["bookings"],
    queryFn: getBookings,
  });
};

export const useGetBookingById = (id: string) => {
  return useQuery({
    queryKey: ["booking", id],
    queryFn: () => getBookingById(id),
    enabled: !!id,
  });
};

export const useApproveBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveBooking,
    onSuccess: (data) => {
      toast.success(data.message || "Booking approved successfully");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["booking"] });
    },
    onError: (error: unknown) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to approve booking");
      } else {
        toast.error("Failed to approve booking");
      }
    },
  });
};

export const useCancelBooking = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelBooking,
    onSuccess: (data) => {
      toast.success(data.message || "Booking cancelled successfully");
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["booking"] });
    },
    onError: (error: unknown) => {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Failed to cancel booking");
      } else {
        toast.error("Failed to cancel booking");
      }
    },
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      toast.success("Booking created successfully!");
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
    onError: (error: unknown) => {
      if (isAxiosError(error)) {
        if (error.response?.status === 401) {
          toast.error("Authentication Required", {
            description: "Please login to book this property.",
          });
          // Get the current pathname from the URL
          const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
          router.push(`/login?from=${encodeURIComponent(currentPath)}`);
        } else if (error.response?.status === 409) {
          toast.error("Property Already Booked", {
            description: "This property has already been booked by someone else. Please try another property.",
          });
        } else {
          toast.error(error.response?.data?.message || "Failed to create booking");
        }
      } else if (error instanceof Error) {
        toast.error(error.message || "Failed to create booking");
      } else {
        toast.error("Failed to create booking");
      }
    },
  });
}; 