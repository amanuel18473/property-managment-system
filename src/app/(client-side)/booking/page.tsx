"use client";

import { useAuthStore } from "@/stores/authStore";
import { Suspense } from "react";

function BookingPageContent() {
  const user = useAuthStore((state) => state.user);

  return (
    <Suspense fallback={<div>Loading...</div>}>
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
    </Suspense>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={null}>
      <BookingPageContent />
    </Suspense>
  );
}
