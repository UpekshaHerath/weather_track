import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { Spacing, Typography } from '@/constants/theme';
import { formatTemp } from '@/constants/units';
import type { WxCurrent, WxLocation } from '@/services/api/types';
import { useSettings } from '@/store/settings';

type Props = {
  location: WxLocation;
  current: WxCurrent;
  textColor: string;
  mutedColor: string;
};

export function CurrentCard({ location, current, textColor, mutedColor }: Props) {
  const tempUnit = useSettings((s) => s.tempUnit);
  const iconUrl = `https:${current.condition.icon}`;
  return (
    <Animated.View entering={FadeInUp.duration(450)} style={styles.root}>
      <ThemedText style={[Typography.h2, { color: textColor }]}>
        {location.name}
      </ThemedText>
      <ThemedText style={[Typography.body, { color: mutedColor }]}>
        {location.region ? `${location.region}, ` : ''}
        {location.country}
      </ThemedText>

      <Animated.View entering={FadeInDown.delay(120).duration(500)} style={styles.tempRow}>
        <ThemedText style={[Typography.display, { color: textColor }]}>
          {formatTemp(current.temp_c, tempUnit)}
        </ThemedText>
        <Image source={{ uri: iconUrl }} style={styles.icon} contentFit="contain" />
      </Animated.View>

      <ThemedText style={[Typography.h3, { color: textColor }]}>
        {current.condition.text}
      </ThemedText>
      <ThemedText style={[Typography.body, { color: mutedColor }]}>
        Feels like {formatTemp(current.feelslike_c, tempUnit)}
      </ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { gap: 4 },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.sm,
  },
  icon: { width: 96, height: 96 },
});
