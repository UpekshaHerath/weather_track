import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import type { WxAstro, WxLocation } from '@/services/api/types';

type Props = {
  astro: WxAstro;
  location: WxLocation;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  cardBorder: string;
};

function parseTime12(s: string): number {
  const m = /(\d{1,2}):(\d{1,2})\s*(AM|PM)/i.exec(s);
  if (!m) return 0;
  let h = parseInt(m[1], 10);
  const min = parseInt(m[2], 10);
  const pm = m[3].toUpperCase() === 'PM';
  if (h === 12) h = 0;
  if (pm) h += 12;
  return h * 60 + min;
}

function parseLocalNowMinutes(localtime: string): number {
  const m = /(\d{1,2}):(\d{1,2})/.exec(localtime);
  if (!m) return 0;
  return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
}

export function SunArc({ astro, location, textColor, mutedColor, cardBg, cardBorder }: Props) {
  const sunriseMin = parseTime12(astro.sunrise);
  const sunsetMin = parseTime12(astro.sunset);
  const nowMin = parseLocalNowMinutes(location.localtime);
  const span = Math.max(sunsetMin - sunriseMin, 1);
  const progressRaw = (nowMin - sunriseMin) / span;
  const progress = Math.min(Math.max(progressRaw, 0), 1);

  const w = 240;
  const h = 110;
  const cx = w / 2;
  const cy = h - 6;
  const r = (w - 32) / 2;
  const angleDeg = 180 - 180 * progress;
  const angleRad = (angleDeg * Math.PI) / 180;
  const sunX = cx + r * Math.cos(angleRad);
  const sunY = cy - r * Math.sin(angleRad);
  const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  const showSun = progressRaw >= 0 && progressRaw <= 1;

  return (
    <View
      style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>SUN</ThemedText>
      <Svg width={w} height={h}>
        <Path d={arcPath} stroke={mutedColor} strokeWidth={1.5} strokeDasharray="4 6" fill="none" />
        {showSun && <Circle cx={sunX} cy={sunY} r={9} fill="#F59E0B" />}
      </Svg>
      <View style={styles.timeRow}>
        <View>
          <ThemedText style={[Typography.caption, { color: mutedColor }]}>SUNRISE</ThemedText>
          <ThemedText style={[Typography.bodyStrong, { color: textColor }]}>
            {astro.sunrise}
          </ThemedText>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <ThemedText style={[Typography.caption, { color: mutedColor }]}>SUNSET</ThemedText>
          <ThemedText style={[Typography.bodyStrong, { color: textColor }]}>
            {astro.sunset}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: Radii.xl,
    borderWidth: 1,
    gap: Spacing.xs,
    alignItems: 'center',
  },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
});
