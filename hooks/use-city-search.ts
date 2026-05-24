import { useQuery } from '@tanstack/react-query';

import { searchCities } from '@/services/api/client';
import { weatherKeys } from '@/services/api/queries';

export function useCitySearch(q: string, enabled = true) {
  const trimmed = q.trim();
  return useQuery({
    queryKey: weatherKeys.search(trimmed),
    queryFn: () => searchCities(trimmed),
    enabled: enabled && trimmed.length >= 2,
    staleTime: 5 * 60 * 1000,
  });
}
