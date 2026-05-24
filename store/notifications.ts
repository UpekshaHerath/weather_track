import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type State = {
  dailySummary: boolean;
  dailyHour: number;
  dailyMinute: number;
  rainSoon: boolean;
  severeAlerts: boolean;
  hasHydrated: boolean;
  setDailySummary: (v: boolean) => void;
  setDailyHour: (h: number) => void;
  setRainSoon: (v: boolean) => void;
  setSevereAlerts: (v: boolean) => void;
};

export const useNotificationsSettings = create<State>()(
  persist(
    (set) => ({
      dailySummary: false,
      dailyHour: 7,
      dailyMinute: 0,
      rainSoon: false,
      severeAlerts: true,
      hasHydrated: false,
      setDailySummary: (dailySummary) => set({ dailySummary }),
      setDailyHour: (dailyHour) => set({ dailyHour }),
      setRainSoon: (rainSoon) => set({ rainSoon }),
      setSevereAlerts: (severeAlerts) => set({ severeAlerts }),
    }),
    {
      name: 'weather-track.notifications',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        dailySummary: s.dailySummary,
        dailyHour: s.dailyHour,
        dailyMinute: s.dailyMinute,
        rainSoon: s.rainSoon,
        severeAlerts: s.severeAlerts,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hasHydrated = true;
      },
    }
  )
);
