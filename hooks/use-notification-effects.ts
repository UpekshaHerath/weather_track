import { useEffect } from 'react';

import {
  cancelDailySummary,
  maybeFireRainSoon,
  maybeFireSevereAlerts,
  scheduleDailySummary,
} from '@/services/notifications/manager';
import type { WxForecastResponse } from '@/services/api/types';
import { useNotificationsSettings } from '@/store/notifications';
import { useSettings } from '@/store/settings';

export function useNotificationEffects(data: WxForecastResponse | undefined) {
  const { dailySummary, dailyHour, dailyMinute, rainSoon, severeAlerts } = useNotificationsSettings();
  const tempUnit = useSettings((s) => s.tempUnit);

  useEffect(() => {
    if (!data) return;
    if (dailySummary) {
      void scheduleDailySummary({ hour: dailyHour, minute: dailyMinute, data, tempUnit });
    } else {
      void cancelDailySummary();
    }
  }, [data, dailySummary, dailyHour, dailyMinute, tempUnit]);

  useEffect(() => {
    if (!data || !rainSoon) return;
    void maybeFireRainSoon(data);
  }, [data, rainSoon]);

  useEffect(() => {
    if (!data || !severeAlerts) return;
    void maybeFireSevereAlerts(data);
  }, [data, severeAlerts]);
}
