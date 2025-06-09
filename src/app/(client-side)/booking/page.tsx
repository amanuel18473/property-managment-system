"use client";

import { useAuthStore } from "@/stores/authStore";

export default function BookingPageContent() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">
          {user ? `Welcome, ${user.fullName}!` : "Welcome!"}
        </p>
        <p className="text-gray-500 mt-2">
          Your bookings will appear here. You haven&apos;t made any bookings
          yet.
        </p>
      </div>
    </div>
  );
}
