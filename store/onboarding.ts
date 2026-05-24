import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type State = {
  completed: boolean;
  hasHydrated: boolean;
  setCompleted: (v: boolean) => void;
};

export const useOnboarding = create<State>()(
  persist(
    (set) => ({
      completed: false,
      hasHydrated: false,
      setCompleted: (completed) => set({ completed }),
    }),
    {
      name: 'weather-track.onboarding',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ completed: s.completed }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hasHydrated = true;
      },
    }
  )
);
