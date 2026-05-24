import { activeToQuery, useActiveLocation } from '@/store/active-location';
import { useForecast } from './use-forecast';

export function useActiveForecast(days = 3) {
  const active = useActiveLocation((s) => s.active);
  return useForecast({
    query: active ? activeToQuery(active) : null,
    days,
  });
}
