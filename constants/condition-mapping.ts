import type { ConditionBucket } from './gradients';

const THUNDER = new Set([1087, 1273, 1276, 1279, 1282]);
const RAIN = new Set([
  1063, 1150, 1153, 1168, 1171, 1180, 1183, 1186, 1189, 1192, 1195, 1198, 1201, 1240, 1243, 1246,
]);
const SNOW = new Set([
  1066, 1069, 1072, 1114, 1117, 1204, 1207, 1210, 1213, 1216, 1219, 1222, 1225, 1237, 1249, 1252,
  1255, 1258, 1261, 1264,
]);
const FOG = new Set([1030, 1135, 1147]);

export function bucketFor(code: number, isDay: 0 | 1): ConditionBucket {
  if (THUNDER.has(code)) return 'thunder';
  if (RAIN.has(code)) return 'rain';
  if (SNOW.has(code)) return 'snow';
  if (FOG.has(code)) return 'fog';
  if (code === 1009) return 'overcast';
  if (code === 1003 || code === 1006) return isDay ? 'cloudyDay' : 'cloudyNight';
  if (code === 1000) return isDay ? 'clearDay' : 'clearNight';
  return isDay ? 'cloudyDay' : 'cloudyNight';
}

export function conditionTextColor(bucket: ConditionBucket, scheme: 'light' | 'dark'): string {
  if (scheme === 'light') return '#0B1220';
  switch (bucket) {
    case 'clearNight':
    case 'cloudyNight':
    case 'thunder':
    case 'rain':
      return '#F5F7FB';
    case 'snow':
    case 'fog':
    case 'overcast':
    case 'cloudyDay':
      return '#0B1220';
    case 'clearDay':
      return '#0B1220';
  }
}

export function conditionMutedColor(bucket: ConditionBucket, scheme: 'light' | 'dark'): string {
  if (scheme === 'light') return 'rgba(11, 18, 32, 0.6)';
  switch (bucket) {
    case 'clearNight':
    case 'cloudyNight':
    case 'thunder':
    case 'rain':
      return 'rgba(245, 247, 251, 0.7)';
    default:
      return 'rgba(11, 18, 32, 0.6)';
  }
}
