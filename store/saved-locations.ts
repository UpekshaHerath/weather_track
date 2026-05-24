import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type SavedCity = {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
};

type State = {
  cities: SavedCity[];
  hasHydrated: boolean;
  add: (city: SavedCity) => void;
  remove: (id: number) => void;
  reorder: (from: number, to: number) => void;
};

export const useSavedLocations = create<State>()(
  persist(
    (set) => ({
      cities: [],
      hasHydrated: false,
      add: (city) =>
        set((s) => {
          if (s.cities.some((c) => c.id === city.id)) return s;
          return { cities: [...s.cities, city] };
        }),
      remove: (id) => set((s) => ({ cities: s.cities.filter((c) => c.id !== id) })),
      reorder: (from, to) =>
        set((s) => {
          const next = [...s.cities];
          const [moved] = next.splice(from, 1);
          next.splice(to, 0, moved);
          return { cities: next };
        }),
    }),
    {
      name: 'weather-track.saved-locations',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ cities: s.cities }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hasHydrated = true;
      },
    }
  )
);
