import { useQuery } from '@tanstack/react-query';

import { fetchForecast } from '@/services/api/client';
import { weatherKeys } from '@/services/api/queries';
import type { WxQueryInput } from '@/services/api/types';

type Options = {
  query: WxQueryInput | null;
  days?: number;
  enabled?: boolean;
};

export function useForecast({ query, days = 3, enabled = true }: Options) {
  return useQuery({
    queryKey: query ? weatherKeys.forecast(query, days) : ['weather', 'forecast', 'noop'],
    queryFn: () => fetchForecast({ query: query!, days, aqi: true, alerts: true }),
    enabled: enabled && query != null,
    staleTime: 10 * 60 * 1000,
    refetchOnMount: false,
  });
}
