import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';

type Props = {
  label: string;
  tone: 'neutral' | 'warning';
  textColor: string;
};

export function StatusPill({ label, tone, textColor }: Props) {
  const bg =
    tone === 'warning' ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.16)';
  const border =
    tone === 'warning' ? 'rgba(245, 158, 11, 0.55)' : 'rgba(255, 255, 255, 0.25)';
  return (
    <View style={[styles.pill, { backgroundColor: bg, borderColor: border }]}>
      <ThemedText style={[Typography.caption, { color: textColor }]}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radii.pill,
    borderWidth: 1,
  },
});
