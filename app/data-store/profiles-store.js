import { create } from "zustand";

const profilesStore = create((set) => ({
  profiles: [],

  addProfile: (profile) =>
    set((state) => ({
      profiles: [...state.profiles, profile],
    })),
}));

export default profilesStore;