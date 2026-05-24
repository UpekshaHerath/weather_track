import AsyncStorage from '@react-native-async-storage/async-storage';

import { formatTemp, type TempUnit } from '@/constants/units';
import { isExpoGo } from '@/lib/runtime';
import type { WxAlert, WxForecastResponse } from '@/services/api/types';

type NotificationsModule = typeof import('expo-notifications');

let cached: NotificationsModule | null = null;
function getNotif(): NotificationsModule | null {
  if (isExpoGo) return null;
  if (cached) return cached;
  cached = require('expo-notifications') as NotificationsModule;
  return cached;
}

const DAILY_ID = 'weather-track.daily-summary';
const RAIN_SOON_KEY = 'weather-track.rain-soon.last';
const ALERT_SEEN_KEY = 'weather-track.alerts.seen';
const RAIN_SOON_COOLDOWN_MS = 3 * 60 * 60 * 1000;

export async function ensurePermission(): Promise<boolean> {
  const N = getNotif();
  if (!N) return false;
  const current = await N.getPermissionsAsync();
  if (current.status === 'granted') return true;
  if (!current.canAskAgain) return false;
  const req = await N.requestPermissionsAsync({
    ios: { allowAlert: true, allowBadge: false, allowSound: true },
  });
  return req.status === 'granted';
}

export async function cancelDailySummary() {
  const N = getNotif();
  if (!N) return;
  try {
    await N.cancelScheduledNotificationAsync(DAILY_ID);
  } catch {
    // identifier may not exist yet; ignore
  }
}

type DailySummaryArgs = {
  hour: number;
  minute: number;
  data: WxForecastResponse;
  tempUnit: TempUnit;
};

export async function scheduleDailySummary({ hour, minute, data, tempUnit }: DailySummaryArgs) {
  const N = getNotif();
  if (!N) return;
  const tomorrow = data.forecast.forecastday[1] ?? data.forecast.forecastday[0];
  if (!tomorrow) return;
  const body = `${tomorrow.day.condition.text}. High ${formatTemp(
    tomorrow.day.maxtemp_c,
    tempUnit
  )} · Low ${formatTemp(tomorrow.day.mintemp_c, tempUnit)}.`;
  const title = `Good morning · ${data.location.name}`;

  await cancelDailySummary();
  await N.scheduleNotificationAsync({
    identifier: DAILY_ID,
    content: { title, body, data: { type: 'daily', location: data.location.name } },
    trigger: {
      type: N.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
}

export async function maybeFireRainSoon(data: WxForecastResponse) {
  const N = getNotif();
  if (!N) return;
  const nowSec = Math.floor(Date.now() / 1000);
  const next2 = data.forecast.forecastday
    .flatMap((d) => d.hour)
    .filter((h) => h.time_epoch >= nowSec - 1800 && h.time_epoch <= nowSec + 2 * 3600);
  const worst = next2.reduce(
    (acc, h) => (h.chance_of_rain > acc.chance_of_rain ? h : acc),
    { chance_of_rain: 0, time_epoch: nowSec, condition: { text: '' } } as (typeof next2)[number]
  );
  if (worst.chance_of_rain < 50) return;

  const lastStr = await AsyncStorage.getItem(RAIN_SOON_KEY);
  const last = lastStr ? parseInt(lastStr, 10) : 0;
  if (Date.now() - last < RAIN_SOON_COOLDOWN_MS) return;

  await N.scheduleNotificationAsync({
    content: {
      title: `Rain likely in ${data.location.name}`,
      body: `${worst.chance_of_rain}% chance within the next 2 hours — ${worst.condition.text}.`,
      data: { type: 'rain-soon' },
    },
    trigger: null,
  });
  await AsyncStorage.setItem(RAIN_SOON_KEY, String(Date.now()));
}

function alertHash(a: WxAlert): string {
  return `${a.event}|${a.effective}|${a.expires}`;
}

export async function maybeFireSevereAlerts(data: WxForecastResponse) {
  const N = getNotif();
  if (!N) return;
  const alerts = data.alerts?.alert ?? [];
  if (alerts.length === 0) return;
  const seenStr = await AsyncStorage.getItem(ALERT_SEEN_KEY);
  const seen: string[] = seenStr ? JSON.parse(seenStr) : [];
  const seenSet = new Set(seen);
  const fresh = alerts.filter((a) => !seenSet.has(alertHash(a)));
  if (fresh.length === 0) return;

  for (const a of fresh) {
    await N.scheduleNotificationAsync({
      content: {
        title: `${a.severity || 'Alert'} · ${data.location.name}`,
        body: a.headline || a.event,
        data: { type: 'severe-alert', event: a.event },
      },
      trigger: null,
    });
    seenSet.add(alertHash(a));
  }
  const next = Array.from(seenSet).slice(-50);
  await AsyncStorage.setItem(ALERT_SEEN_KEY, JSON.stringify(next));
}
