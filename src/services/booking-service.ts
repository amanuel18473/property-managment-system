import axiosInstance from "@/lib/axios-instance";

export interface BookingPayload {
  property: string;
  startDate?: string;
  endDate?: string;
}

export interface Booking {
  _id: string;
  id: string;
  property: {
    _id: string;
    name: string;
    status: string;
    price: number;
    category: {
      _id: string;
      name: string;
    };
    agent?: {
      _id: string;
      fullName: string;
      email: string;
    };
  } | null;
  user: {
    _id: string;
    email: string;
    fullName?: string;
    phoneNumber?: string;
  };
  propertyStatus: string;
  categoryType: string;
  status: string;
  paymentStatus: string;
  startDate?: string;
  endDate?: string;
  totalDays?: number;
  totalPrice?: number;
  createdAt: string;
  updatedAt: string;
}

export interface BookingsResponse {
  success: boolean;
  bookings: Booking[];
}

export interface SingleBookingResponse {
  success: boolean;
  message?: string;
  booking: Booking;
}

export const createBooking = async (data: BookingPayload) => {
  const res = await axiosInstance.post("/bookings/create", data);
  return res.data;
};

export const getBookings = async (): Promise<BookingsResponse> => {
  const res = await axiosInstance.get("/bookings");
  return res.data;
};

export const getBookingById = async (id: string): Promise<SingleBookingResponse> => {
  const res = await axiosInstance.get(`/bookings/${id}`);
  return res.data;
};

export const approveBooking = async (id: string): Promise<SingleBookingResponse> => {
  const res = await axiosInstance.patch(`/bookings/${id}/approve`);
  return res.data;
};

export const cancelBooking = async (id: string): Promise<SingleBookingResponse> => {
  const res = await axiosInstance.patch(`/bookings/${id}/cancel`);
  return res.data;
}; 