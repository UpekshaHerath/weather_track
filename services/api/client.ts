import type {
  WxForecastResponse,
  WxQueryInput,
  WxSearchResult,
} from './types';

const BASE_URL = 'https://api.weatherapi.com/v1';

export class WeatherApiError extends Error {
  constructor(
    message: string,
    public readonly code: number,
    public readonly status: number
  ) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

function getApiKey(): string {
  const key = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
  if (!key) {
    throw new WeatherApiError(
      'Missing EXPO_PUBLIC_WEATHER_API_KEY. Create a .env file with your WeatherAPI.com key.',
      0,
      0
    );
  }
  return key;
}

function toQ(input: WxQueryInput): string {
  return typeof input === 'string' ? input : `${input.lat},${input.lon}`;
}

async function request<T>(path: string, params: Record<string, string>): Promise<T> {
  const search = new URLSearchParams({ key: getApiKey(), ...params }).toString();
  const url = `${BASE_URL}${path}?${search}`;
  const res = await fetch(url);
  if (!res.ok) {
    let code = res.status;
    let message = res.statusText;
    try {
      const body = (await res.json()) as { error?: { code: number; message: string } };
      if (body?.error) {
        code = body.error.code;
        message = body.error.message;
      }
    } catch {
      // body not JSON, fall through with status text
    }
    throw new WeatherApiError(message, code, res.status);
  }
  return (await res.json()) as T;
}

export type FetchForecastOptions = {
  query: WxQueryInput;
  days?: number;
  aqi?: boolean;
  alerts?: boolean;
  lang?: string;
};

export function fetchForecast({
  query,
  days = 3,
  aqi = true,
  alerts = true,
  lang,
}: FetchForecastOptions): Promise<WxForecastResponse> {
  const params: Record<string, string> = {
    q: toQ(query),
    days: String(days),
    aqi: aqi ? 'yes' : 'no',
    alerts: alerts ? 'yes' : 'no',
  };
  if (lang) params.lang = lang;
  return request<WxForecastResponse>('/forecast.json', params);
}

export function searchCities(query: string): Promise<WxSearchResult[]> {
  return request<WxSearchResult[]>('/search.json', { q: query });
}
