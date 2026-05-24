import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radii, Spacing, Typography } from '@/constants/theme';
import type { WxAlert } from '@/services/api/types';

type Props = {
  alerts: WxAlert[];
};

function severityColor(severity: string): string {
  const s = severity?.toLowerCase() ?? '';
  if (s.includes('extreme')) return '#7F1D1D';
  if (s.includes('severe')) return '#DC2626';
  if (s.includes('moderate')) return '#F97316';
  if (s.includes('minor')) return '#EAB308';
  return '#DC2626';
}

export function AlertsBanner({ alerts }: Props) {
  const [expanded, setExpanded] = useState(false);
  if (!alerts || alerts.length === 0) return null;
  const top = alerts[0];
  const color = severityColor(top.severity);

  return (
    <Pressable onPress={() => setExpanded((e) => !e)} style={[styles.root, { borderColor: color }]}>
      <View style={[styles.stripe, { backgroundColor: color }]} />
      <View style={styles.body}>
        <ThemedText style={[Typography.caption, { color }]}>
          {top.severity?.toUpperCase() || 'ALERT'}
          {alerts.length > 1 ? ` · +${alerts.length - 1} more` : ''}
        </ThemedText>
        <ThemedText style={[Typography.bodyStrong, { color: '#FFFFFF' }]} numberOfLines={expanded ? undefined : 2}>
          {top.headline || top.event}
        </ThemedText>
        {expanded && (
          <>
            {top.desc ? (
              <ThemedText style={[Typography.body, { color: 'rgba(255,255,255,0.85)', marginTop: 6 }]}>
                {top.desc}
              </ThemedText>
            ) : null}
            {top.instruction ? (
              <ThemedText
                style={[Typography.bodyStrong, { color: '#FFFFFF', marginTop: Spacing.xs }]}>
                {top.instruction}
              </ThemedText>
            ) : null}
            {alerts.slice(1).map((a, i) => (
              <View key={i} style={{ marginTop: Spacing.md }}>
                <ThemedText style={[Typography.caption, { color: severityColor(a.severity) }]}>
                  {a.severity?.toUpperCase() || 'ALERT'}
                </ThemedText>
                <ThemedText style={[Typography.bodyStrong, { color: '#FFFFFF' }]}>
                  {a.headline || a.event}
                </ThemedText>
              </View>
            ))}
          </>
        )}
        <ThemedText style={[Typography.caption, { color: 'rgba(255,255,255,0.7)', marginTop: 4 }]}>
          {expanded ? 'Tap to collapse' : 'Tap for details'}
        </ThemedText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    backgroundColor: 'rgba(11, 18, 32, 0.65)',
    borderRadius: Radii.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  stripe: { width: 4 },
  body: { flex: 1, padding: Spacing.md, gap: 2 },
});
