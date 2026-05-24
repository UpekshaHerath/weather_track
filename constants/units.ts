export type TempUnit = 'C' | 'F';
export type SpeedUnit = 'kmh' | 'mph' | 'ms';
export type PrecipUnit = 'mm' | 'in';
export type PressureUnit = 'hPa' | 'inHg';

export const SPEED_LABEL: Record<SpeedUnit, string> = {
  kmh: 'km/h',
  mph: 'mph',
  ms: 'm/s',
};

export const PRECIP_LABEL: Record<PrecipUnit, string> = {
  mm: 'mm',
  in: 'in',
};

export const PRESSURE_LABEL: Record<PressureUnit, string> = {
  hPa: 'hPa',
  inHg: 'inHg',
};

export function formatTemp(celsius: number, unit: TempUnit): string {
  const v = unit === 'F' ? celsius * 1.8 + 32 : celsius;
  return `${Math.round(v)}°`;
}

export function formatSpeed(kmh: number, unit: SpeedUnit): string {
  let v = kmh;
  if (unit === 'mph') v = kmh * 0.621371;
  else if (unit === 'ms') v = kmh / 3.6;
  return `${Math.round(v)} ${SPEED_LABEL[unit]}`;
}

export function formatPrecip(mm: number, unit: PrecipUnit): string {
  const v = unit === 'in' ? mm / 25.4 : mm;
  return `${v.toFixed(unit === 'in' ? 2 : 1)} ${PRECIP_LABEL[unit]}`;
}

export function formatPressure(hpa: number, unit: PressureUnit): string {
  const v = unit === 'inHg' ? hpa * 0.02953 : hpa;
  return `${unit === 'inHg' ? v.toFixed(2) : Math.round(v)} ${PRESSURE_LABEL[unit]}`;
}
