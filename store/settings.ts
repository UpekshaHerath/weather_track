import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { PrecipUnit, PressureUnit, SpeedUnit, TempUnit } from '@/constants/units';

export type ThemePreference = 'system' | 'light' | 'dark';

type State = {
  tempUnit: TempUnit;
  speedUnit: SpeedUnit;
  precipUnit: PrecipUnit;
  pressureUnit: PressureUnit;
  themePreference: ThemePreference;
  hasHydrated: boolean;
  setTempUnit: (u: TempUnit) => void;
  setSpeedUnit: (u: SpeedUnit) => void;
  setPrecipUnit: (u: PrecipUnit) => void;
  setPressureUnit: (u: PressureUnit) => void;
  setThemePreference: (t: ThemePreference) => void;
};

export const useSettings = create<State>()(
  persist(
    (set) => ({
      tempUnit: 'C',
      speedUnit: 'kmh',
      precipUnit: 'mm',
      pressureUnit: 'hPa',
      themePreference: 'system',
      hasHydrated: false,
      setTempUnit: (tempUnit) => set({ tempUnit }),
      setSpeedUnit: (speedUnit) => set({ speedUnit }),
      setPrecipUnit: (precipUnit) => set({ precipUnit }),
      setPressureUnit: (pressureUnit) => set({ pressureUnit }),
      setThemePreference: (themePreference) => set({ themePreference }),
    }),
    {
      name: 'weather-track.settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        tempUnit: s.tempUnit,
        speedUnit: s.speedUnit,
        precipUnit: s.precipUnit,
        pressureUnit: s.pressureUnit,
        themePreference: s.themePreference,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hasHydrated = true;
      },
    }
  )
);
