import { FlashList } from '@shopify/flash-list';
import dayjs from 'dayjs';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { formatTemp } from '@/constants/units';
import type { WxForecastDay, WxHour } from '@/services/api/types';
import { useSettings } from '@/store/settings';

type Props = {
  forecastday: WxForecastDay[];
  nowEpoch: number;
  textColor: string;
  mutedColor: string;
  cellBg: string;
  cellBorder: string;
};

function flattenNextHours(forecastday: WxForecastDay[], nowEpoch: number, count = 24): WxHour[] {
  const all: WxHour[] = [];
  for (const d of forecastday) all.push(...d.hour);
  return all.filter((h) => h.time_epoch >= nowEpoch - 3600).slice(0, count);
}

export function HourlyStrip({
  forecastday,
  nowEpoch,
  textColor,
  mutedColor,
  cellBg,
  cellBorder,
}: Props) {
  const tempUnit = useSettings((s) => s.tempUnit);
  const hours = flattenNextHours(forecastday, nowEpoch, 24);

  return (
    <View style={styles.root}>
      <ThemedText style={[Typography.caption, { color: mutedColor, marginLeft: Spacing.xs }]}>
        NEXT 24 HOURS
      </ThemedText>
      <FlashList
        horizontal
        data={hours}
        keyExtractor={(item) => String(item.time_epoch)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: Spacing.xs, paddingVertical: Spacing.sm }}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.cell,
              { backgroundColor: cellBg, borderColor: cellBorder },
            ]}>
            <ThemedText style={[Typography.caption, { color: mutedColor }]}>
              {index === 0 ? 'Now' : dayjs.unix(item.time_epoch).format('h A')}
            </ThemedText>
            <Image
              source={{ uri: `https:${item.condition.icon}` }}
              style={styles.icon}
              contentFit="contain"
            />
            <ThemedText style={[Typography.bodyStrong, { color: textColor }]}>
              {formatTemp(item.temp_c, tempUnit)}
            </ThemedText>
            {item.chance_of_rain > 20 && (
              <ThemedText style={[Typography.caption, { color: mutedColor }]}>
                {item.chance_of_rain}%
              </ThemedText>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: Spacing.xs },
  cell: {
    width: 68,
    paddingVertical: Spacing.sm,
    marginHorizontal: 4,
    borderRadius: Radii.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  icon: { width: 36, height: 36 },
});
