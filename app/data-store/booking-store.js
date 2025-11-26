import { create } from "zustand";

const bookingStore = create((set) => ({
  selectedPlace: null,
  userDetails: {},

  selectPlace: (place) => set({ selectedPlace: place }),
  setUserDetails: (details) => set({ userDetails: details }),
  clearBooking: () => set({ selectedPlace: null, userDetails: {} }),
}));

export default bookingStore;
