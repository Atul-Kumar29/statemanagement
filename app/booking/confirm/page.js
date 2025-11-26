"use client";
import React from "react";
import { useRouter } from "next/navigation";
import bookingStore from "../../data-store/booking-store";

export default function BookingConfirmPage() {
  const router = useRouter();
  const { selectedPlace, userDetails, clearBooking } = bookingStore();

  if (!selectedPlace || !userDetails || !userDetails.name) {
    return (
      <div className="p-6">
        <div className="text-lg">No booking found.</div>
        <button onClick={() => router.push("/")} className="text-blue-600 underline mt-2">
          Go Home
        </button>
      </div>
    );
  }

  function finish() {
    clearBooking();
    router.push("/");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Booking Successful!</h1>
      <div className="border rounded p-4 bg-green-50 max-w-md">
        <div className="font-bold text-lg">Place: {selectedPlace.name}</div>
        <div className="mt-2">Name: {userDetails.name}</div>
        <div>Age: {userDetails.age}</div>
        <div>Phone: {userDetails.phone}</div>
      </div>
      <div className="mt-4">
        <button onClick={finish} className="bg-blue-600 text-white px-4 py-2 rounded">
          Done
        </button>
      </div>
    </div>
  );
}
