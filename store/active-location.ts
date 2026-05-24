import { create } from 'zustand';

export type ActiveLocation =
  | {
      kind: 'gps';
      lat: number;
      lon: number;
      label?: string;
    }
  | {
      kind: 'city';
      id: number;
      name: string;
      region: string;
      country: string;
      lat: number;
      lon: number;
    };

type State = {
  active: ActiveLocation | null;
  setActive: (loc: ActiveLocation) => void;
  clear: () => void;
};

export const useActiveLocation = create<State>((set) => ({
  active: null,
  setActive: (loc) => set({ active: loc }),
  clear: () => set({ active: null }),
}));

export function activeToQuery(loc: ActiveLocation): { lat: number; lon: number } {
  return { lat: loc.lat, lon: loc.lon };
}
