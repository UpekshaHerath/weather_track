import type { WxQueryInput } from './types';

export const weatherKeys = {
  all: ['weather'] as const,
  forecast: (query: WxQueryInput, days: number) =>
    [...weatherKeys.all, 'forecast', queryToKey(query), days] as const,
  search: (q: string) => [...weatherKeys.all, 'search', q] as const,
};

function queryToKey(query: WxQueryInput): string {
  if (typeof query === 'string') return `q:${query}`;
  return `ll:${query.lat.toFixed(3)},${query.lon.toFixed(3)}`;
}
