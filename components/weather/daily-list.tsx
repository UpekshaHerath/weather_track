import dayjs from 'dayjs';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { formatTemp } from '@/constants/units';
import type { WxForecastDay } from '@/services/api/types';
import { useSettings } from '@/store/settings';

type Props = {
  days: WxForecastDay[];
  textColor: string;
  mutedColor: string;
  rowBg: string;
  rowBorder: string;
};

export function DailyList({ days, textColor, mutedColor, rowBg, rowBorder }: Props) {
  const tempUnit = useSettings((s) => s.tempUnit);
  return (
    <View style={styles.root}>
      <ThemedText style={[Typography.caption, { color: mutedColor, marginLeft: Spacing.xs }]}>
        FORECAST
      </ThemedText>
      <View style={{ gap: Spacing.xs }}>
        {days.map((d, i) => {
          const label = i === 0 ? 'Today' : dayjs(d.date).format('ddd, MMM D');
          return (
            <View
              key={d.date}
              style={[
                styles.row,
                { backgroundColor: rowBg, borderColor: rowBorder },
              ]}>
              <ThemedText style={[Typography.bodyStrong, { color: textColor, flex: 1 }]}>
                {label}
              </ThemedText>
              <Image
                source={{ uri: `https:${d.day.condition.icon}` }}
                style={styles.icon}
                contentFit="contain"
              />
              <View style={styles.rainBadge}>
                <ThemedText style={[Typography.caption, { color: mutedColor }]}>
                  {d.day.daily_chance_of_rain}%
                </ThemedText>
              </View>
              <View style={styles.tempCol}>
                <ThemedText style={[Typography.body, { color: mutedColor }]}>
                  {formatTemp(d.day.mintemp_c, tempUnit)}
                </ThemedText>
                <ThemedText style={[Typography.bodyStrong, { color: textColor }]}>
                  {formatTemp(d.day.maxtemp_c, tempUnit)}
                </ThemedText>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: Spacing.xs },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.sm,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  icon: { width: 36, height: 36 },
  rainBadge: { minWidth: 40, alignItems: 'flex-end' },
  tempCol: { flexDirection: 'row', gap: Spacing.sm, minWidth: 90, justifyContent: 'flex-end' },
});
