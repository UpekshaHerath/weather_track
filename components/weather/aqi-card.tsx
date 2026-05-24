import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import type { WxAirQuality } from '@/services/api/types';

type Props = {
  aq: WxAirQuality;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  cardBorder: string;
};

const AQI_BANDS = [
  { label: 'Good', color: '#16A34A' },
  { label: 'Moderate', color: '#EAB308' },
  { label: 'Unhealthy for sensitive groups', color: '#F97316' },
  { label: 'Unhealthy', color: '#DC2626' },
  { label: 'Very unhealthy', color: '#9333EA' },
  { label: 'Hazardous', color: '#7F1D1D' },
] as const;

export function AQICard({ aq, textColor, mutedColor, cardBg, cardBorder }: Props) {
  const idx = Math.min(Math.max(aq['us-epa-index'], 1), 6) - 1;
  const band = AQI_BANDS[idx];
  return (
    <View
      style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
      <View style={styles.headerRow}>
        <ThemedText style={[Typography.caption, { color: mutedColor }]}>AIR QUALITY</ThemedText>
        <View style={[styles.dot, { backgroundColor: band.color }]} />
      </View>
      <ThemedText style={[Typography.h2, { color: textColor }]}>{band.label}</ThemedText>
      <View style={styles.bar}>
        {AQI_BANDS.map((b, i) => (
          <View
            key={b.label}
            style={[
              styles.barSeg,
              {
                backgroundColor: b.color,
                opacity: i === idx ? 1 : 0.35,
              },
            ]}
          />
        ))}
      </View>
      <View style={styles.pollutantRow}>
        <Pollutant label="PM2.5" value={aq.pm2_5} textColor={textColor} mutedColor={mutedColor} />
        <Pollutant label="PM10" value={aq.pm10} textColor={textColor} mutedColor={mutedColor} />
        <Pollutant label="O₃" value={aq.o3} textColor={textColor} mutedColor={mutedColor} />
        <Pollutant label="NO₂" value={aq.no2} textColor={textColor} mutedColor={mutedColor} />
      </View>
    </View>
  );
}

function Pollutant({
  label,
  value,
  textColor,
  mutedColor,
}: {
  label: string;
  value: number;
  textColor: string;
  mutedColor: string;
}) {
  return (
    <View style={styles.pollutant}>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>{label}</ThemedText>
      <ThemedText style={[Typography.bodyStrong, { color: textColor }]}>
        {value.toFixed(1)}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: Radii.xl,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6 },
  bar: { flexDirection: 'row', height: 6, borderRadius: 3, overflow: 'hidden', gap: 2 },
  barSeg: { flex: 1, borderRadius: 2 },
  pollutantRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.xs },
  pollutant: { alignItems: 'center', flex: 1 },
});
