import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Radii, Spacing } from '@/constants/theme';

type Props = {
  tone: 'light' | 'dark';
  style?: ViewStyle | ViewStyle[];
  children: ReactNode;
};

export function GlassCard({ tone, style, children }: Props) {
  const bg = tone === 'dark' ? 'rgba(255, 255, 255, 0.10)' : 'rgba(255, 255, 255, 0.55)';
  const border =
    tone === 'dark' ? 'rgba(255, 255, 255, 0.18)' : 'rgba(11, 18, 32, 0.08)';
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: bg, borderColor: border },
        style as ViewStyle,
      ]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.xl,
    borderWidth: 1,
    padding: Spacing.lg,
  },
});
