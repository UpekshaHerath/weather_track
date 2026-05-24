import { isExpoGo } from '@/lib/runtime';

let registered = false;

export function registerNotificationHandler() {
  if (registered || isExpoGo) return;
  registered = true;
  const Notifications = require('expo-notifications') as typeof import('expo-notifications');
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: true,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });
}
