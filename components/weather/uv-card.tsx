import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';

type Props = {
  uv: number;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  cardBorder: string;
};

function uvLabel(uv: number): { label: string; color: string } {
  if (uv < 3) return { label: 'Low', color: '#16A34A' };
  if (uv < 6) return { label: 'Moderate', color: '#EAB308' };
  if (uv < 8) return { label: 'High', color: '#F97316' };
  if (uv < 11) return { label: 'Very high', color: '#DC2626' };
  return { label: 'Extreme', color: '#9333EA' };
}

export function UVCard({ uv, textColor, mutedColor, cardBg, cardBorder }: Props) {
  const meta = uvLabel(uv);
  const pct = Math.min(uv / 11, 1);
  return (
    <View style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>UV INDEX</ThemedText>
      <ThemedText style={[Typography.h1, { color: textColor }]}>{Math.round(uv)}</ThemedText>
      <ThemedText style={[Typography.bodyStrong, { color: meta.color }]}>{meta.label}</ThemedText>
      <View style={styles.bar}>
        <View
          style={[
            styles.barFill,
            { width: `${pct * 100}%`, backgroundColor: meta.color },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: Radii.xl,
    borderWidth: 1,
    gap: 4,
  },
  bar: { height: 4, borderRadius: 2, backgroundColor: 'rgba(127,127,127,0.2)', marginTop: 6 },
  barFill: { height: '100%', borderRadius: 2 },
});
