import { StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Polygon, Text as SvgText } from 'react-native-svg';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { formatSpeed } from '@/constants/units';
import type { WxCurrent } from '@/services/api/types';
import { useSettings } from '@/store/settings';

type Props = {
  current: WxCurrent;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  cardBorder: string;
};

export function WindCompass({ current, textColor, mutedColor, cardBg, cardBorder }: Props) {
  const speedUnit = useSettings((s) => s.speedUnit);
  const size = 140;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 12;

  return (
    <View
      style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>WIND</ThemedText>
      <Svg width={size} height={size}>
        <Circle cx={cx} cy={cy} r={r} stroke={mutedColor} strokeWidth={1} fill="none" />
        <Circle cx={cx} cy={cy} r={r - 8} stroke={mutedColor} strokeWidth={0.5} fill="none" opacity={0.4} />
        <SvgText x={cx} y={14} textAnchor="middle" fill={mutedColor} fontSize="11" fontWeight="600">
          N
        </SvgText>
        <SvgText x={size - 8} y={cy + 4} textAnchor="middle" fill={mutedColor} fontSize="11">
          E
        </SvgText>
        <SvgText x={cx} y={size - 4} textAnchor="middle" fill={mutedColor} fontSize="11">
          S
        </SvgText>
        <SvgText x={8} y={cy + 4} textAnchor="middle" fill={mutedColor} fontSize="11">
          W
        </SvgText>
        <G rotation={current.wind_degree} originX={cx} originY={cy}>
          <Polygon points={`${cx},${cy - r + 4} ${cx - 6},${cy} ${cx + 6},${cy}`} fill="#F59E0B" />
          <Polygon
            points={`${cx},${cy + r - 4} ${cx - 5},${cy} ${cx + 5},${cy}`}
            fill={mutedColor}
            opacity={0.6}
          />
        </G>
        <Circle cx={cx} cy={cy} r={3} fill={textColor} />
      </Svg>
      <ThemedText style={[Typography.h3, { color: textColor }]}>
        {formatSpeed(current.wind_kph, speedUnit)}
      </ThemedText>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>
        {current.wind_dir} · {current.wind_degree}°
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: Radii.xl,
    borderWidth: 1,
    alignItems: 'center',
    gap: Spacing.xs,
    flex: 1,
  },
});
