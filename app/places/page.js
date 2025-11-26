"use client";
import React from "react";
import { useRouter } from "next/navigation";
import bookingStore from "../data-store/booking-store";

const PLACES = [
  {
    id: 1,
    name: "Taj Mahal",
    desc: "Iconic marble mausoleum in Agra.",
    img: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
  },
  {
    id: 2,
    name: "Hawa Mahal",
    desc: "The Palace of Winds in Jaipur.",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Hawa_Mahal_Jaipur.jpg",
  },
  {
    id: 3,
    name: "Qutub Minar",
    desc: "Historic minaret in Delhi.",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Qutub_Minar.jpg",
  },
  {
    id: 4,
    name: "Mysore Palace",
    desc: "Grand palace in Mysore.",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Mysore_Palace_night.jpg",
  },
  {
    id: 5,
    name: "Goa Beaches",
    desc: "Sandy beaches and relaxed vibes.",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Goa_beach.jpg",
  },
];

export default function PlacesPage() {
  const router = useRouter();
  const { selectPlace } = bookingStore();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tourist Places</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PLACES.map((p) => (
          <div key={p.id} className="border rounded p-4 bg-blue-50 flex space-x-4 items-center">
            <img src={p.img} alt={p.name} className="w-28 h-20 object-cover rounded" />
            <div className="flex-1">
              <div className="font-bold text-lg">{p.name}</div>
              <div className="text-sm text-gray-600">{p.desc}</div>
            </div>
            <div className="mt-2">
              <button
                onClick={() => {
                  selectPlace(p);
                  router.push("/booking/details");
                }}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
