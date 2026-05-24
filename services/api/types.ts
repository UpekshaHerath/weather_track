export type WxLocation = {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
};

export type WxCondition = {
  text: string;
  icon: string;
  code: number;
};

export type WxCurrent = {
  last_updated_epoch: number;
  last_updated: string;
  temp_c: number;
  temp_f: number;
  is_day: 0 | 1;
  condition: WxCondition;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  precip_mm: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  feelslike_f: number;
  vis_km: number;
  uv: number;
  gust_kph: number;
  air_quality?: WxAirQuality;
};

export type WxAirQuality = {
  co: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  'us-epa-index': 1 | 2 | 3 | 4 | 5 | 6;
  'gb-defra-index': number;
};

export type WxHour = {
  time_epoch: number;
  time: string;
  temp_c: number;
  temp_f: number;
  is_day: 0 | 1;
  condition: WxCondition;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  precip_mm: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  feelslike_f: number;
  windchill_c: number;
  heatindex_c: number;
  dewpoint_c: number;
  chance_of_rain: number;
  chance_of_snow: number;
  vis_km: number;
  gust_kph: number;
  uv: number;
};

export type WxAstro = {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_phase: string;
  moon_illumination: number;
  is_moon_up: 0 | 1;
  is_sun_up: 0 | 1;
};

export type WxDay = {
  maxtemp_c: number;
  maxtemp_f: number;
  mintemp_c: number;
  mintemp_f: number;
  avgtemp_c: number;
  totalprecip_mm: number;
  totalsnow_cm: number;
  avgvis_km: number;
  avghumidity: number;
  daily_will_it_rain: 0 | 1;
  daily_chance_of_rain: number;
  daily_will_it_snow: 0 | 1;
  daily_chance_of_snow: number;
  condition: WxCondition;
  uv: number;
};

export type WxForecastDay = {
  date: string;
  date_epoch: number;
  day: WxDay;
  astro: WxAstro;
  hour: WxHour[];
};

export type WxAlert = {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  certainty: string;
  event: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
};

export type WxForecastResponse = {
  location: WxLocation;
  current: WxCurrent;
  forecast: { forecastday: WxForecastDay[] };
  alerts?: { alert: WxAlert[] };
};

export type WxSearchResult = {
  id: number;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  url: string;
};

export type WxQueryInput = string | { lat: number; lon: number };
