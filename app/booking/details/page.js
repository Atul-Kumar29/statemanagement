"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import bookingStore from "../../data-store/booking-store";

export default function BookingDetailsPage() {
  const router = useRouter();
  const { selectedPlace, setUserDetails } = bookingStore();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  if (!selectedPlace) {
    return (
      <div className="p-6">
        <div className="text-lg">No place selected.</div>
        <button
          onClick={() => router.push("/places")}
          className="text-blue-600 underline mt-2"
        >
          Choose a place
        </button>
      </div>
    );
  }

  function onSubmit(e) {
    e.preventDefault();
    setUserDetails({ name, age, phone });
    router.push("/booking/confirm");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Booking for {selectedPlace.name}</h1>
      <form onSubmit={onSubmit} className="max-w-md space-y-4">
        <div>
          <label className="block font-medium">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label className="block font-medium">Age</label>
          <input
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full border p-2 rounded"
            required
            type="number"
          />
        </div>
        <div>
          <label className="block font-medium">Phone</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-2 rounded"
            required
            type="tel"
          />
        </div>
        <div className="flex space-x-2">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
            Confirm Booking
          </button>
          <button type="button" onClick={() => router.push("/places")} className="px-4 py-2 border rounded">
            Change Place
          </button>
        </div>
      </form>
    </div>
  );
}
