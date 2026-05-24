import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { formatPrecip, formatPressure, formatTemp } from '@/constants/units';
import type { WxCurrent } from '@/services/api/types';
import { useSettings } from '@/store/settings';

type Props = {
  current: WxCurrent;
  textColor: string;
  mutedColor: string;
  tileBg: string;
  tileBorder: string;
};

type Tile = { label: string; value: string };

export function MetaGrid({ current, textColor, mutedColor, tileBg, tileBorder }: Props) {
  const tempUnit = useSettings((s) => s.tempUnit);
  const precipUnit = useSettings((s) => s.precipUnit);
  const pressureUnit = useSettings((s) => s.pressureUnit);

  const tiles: Tile[] = [
    { label: 'HUMIDITY', value: `${current.humidity}%` },
    { label: 'FEELS LIKE', value: formatTemp(current.feelslike_c, tempUnit) },
    { label: 'PRESSURE', value: formatPressure(current.pressure_mb, pressureUnit) },
    { label: 'VISIBILITY', value: `${Math.round(current.vis_km)} km` },
    { label: 'CLOUD COVER', value: `${current.cloud}%` },
    { label: 'PRECIP', value: formatPrecip(current.precip_mm, precipUnit) },
  ];

  return (
    <View style={styles.grid}>
      {tiles.map((t) => (
        <View
          key={t.label}
          style={[styles.tile, { backgroundColor: tileBg, borderColor: tileBorder }]}>
          <ThemedText style={[Typography.caption, { color: mutedColor }]}>{t.label}</ThemedText>
          <ThemedText style={[Typography.h3, { color: textColor }]}>{t.value}</ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  tile: {
    flexBasis: '47%',
    flexGrow: 1,
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: 4,
  },
});
