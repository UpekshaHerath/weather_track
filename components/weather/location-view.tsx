import { useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { AlertsBanner } from '@/components/weather/alerts-banner';
import { AQICard } from '@/components/weather/aqi-card';
import { ConditionBackground } from '@/components/weather/condition-background';
import { CurrentCard } from '@/components/weather/current-card';
import { DailyList } from '@/components/weather/daily-list';
import { GlassCard } from '@/components/weather/glass-card';
import { HourlyStrip } from '@/components/weather/hourly-strip';
import { MetaGrid } from '@/components/weather/meta-grid';
import { StatusPill } from '@/components/weather/status-pill';
import { SunArc } from '@/components/weather/sun-arc';
import { UVCard } from '@/components/weather/uv-card';
import { WindCompass } from '@/components/weather/wind-compass';
import {
  bucketFor,
  conditionMutedColor,
  conditionTextColor,
} from '@/constants/condition-mapping';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useForecast } from '@/hooks/use-forecast';
import { useNotificationEffects } from '@/hooks/use-notification-effects';
import { useOnlineStatus } from '@/hooks/use-online-status';
import dayjs from '@/lib/dayjs';
import { haptics } from '@/lib/haptics';
import type { WxQueryInput } from '@/services/api/types';

type Props = {
  query: WxQueryInput;
  width: number;
  headerLabel?: string;
};

export function LocationView({ query, width, headerLabel }: Props) {
  const scheme = useColorScheme() ?? 'light';
  const forecast = useForecast({ query, days: 3 });
  const online = useOnlineStatus();
  const data = forecast.data;
  useNotificationEffects(data);

  const bucket = useMemo(() => {
    if (!data) return 'cloudyDay' as const;
    return bucketFor(data.current.condition.code, data.current.is_day);
  }, [data]);

  const textColor = conditionTextColor(bucket, scheme);
  const mutedColor = conditionMutedColor(bucket, scheme);
  const tone = textColor === '#F5F7FB' ? 'dark' : 'light';
  const cellBg = tone === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.55)';
  const cellBorder = tone === 'dark' ? 'rgba(255, 255, 255, 0.14)' : 'rgba(11, 18, 32, 0.08)';

  const todayAstro = data?.forecast.forecastday[0]?.astro;
  const alerts = data?.alerts?.alert ?? [];

  const isStale = data && forecast.dataUpdatedAt > 0 && Date.now() - forecast.dataUpdatedAt > 15 * 60 * 1000;
  const updatedLabel = forecast.dataUpdatedAt
    ? `Updated ${dayjs(forecast.dataUpdatedAt).fromNow()}`
    : null;

  return (
    <View style={{ width }}>
      <ConditionBackground bucket={bucket} scheme={scheme}>
        <SafeAreaView style={styles.root} edges={['top']}>
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={forecast.isFetching && !forecast.isLoading}
                onRefresh={() => {
                  haptics.light();
                  void forecast.refetch();
                }}
                tintColor={textColor}
              />
            }>
            <View style={styles.headerRow}>
              <ThemedText style={[Typography.caption, { color: mutedColor }]}>
                {headerLabel ?? 'WEATHER TRACK'}
              </ThemedText>
            </View>

            {data && (
              <View style={styles.pillRow}>
                {!online && (
                  <StatusPill label="OFFLINE · CACHED" tone="warning" textColor={textColor} />
                )}
                {isStale && online && (
                  <StatusPill
                    label={updatedLabel ?? 'STALE'}
                    tone="warning"
                    textColor={textColor}
                  />
                )}
                {!isStale && online && updatedLabel && (
                  <StatusPill label={updatedLabel} tone="neutral" textColor={textColor} />
                )}
              </View>
            )}

            {forecast.isLoading && !data && (
              <View style={styles.row}>
                <ActivityIndicator color={textColor} />
                <ThemedText style={[Typography.body, { color: textColor }]}>
                  Loading forecast…
                </ThemedText>
              </View>
            )}

            {forecast.isError && !data && (
              <GlassCard tone={tone}>
                <ThemedText style={[Typography.h3, { color: textColor }]}>
                  Couldn’t fetch weather
                </ThemedText>
                <ThemedText style={[Typography.body, { color: mutedColor, marginTop: 6 }]}>
                  {!online
                    ? 'You appear to be offline and no cached data is available for this location.'
                    : (forecast.error as Error)?.message ?? 'Unknown error'}
                </ThemedText>
                <Pressable
                  onPress={() => {
                    haptics.light();
                    void forecast.refetch();
                  }}
                  style={[styles.btn, { backgroundColor: textColor }]}>
                  <ThemedText
                    style={[
                      Typography.bodyStrong,
                      { color: tone === 'dark' ? '#0B1220' : '#FFFFFF' },
                    ]}>
                    Retry
                  </ThemedText>
                </Pressable>
              </GlassCard>
            )}

            {data && (
              <>
                {alerts.length > 0 && <AlertsBanner alerts={alerts} />}

                <CurrentCard
                  location={data.location}
                  current={data.current}
                  textColor={textColor}
                  mutedColor={mutedColor}
                />

                <HourlyStrip
                  forecastday={data.forecast.forecastday}
                  nowEpoch={data.location.localtime_epoch}
                  textColor={textColor}
                  mutedColor={mutedColor}
                  cellBg={cellBg}
                  cellBorder={cellBorder}
                />

                <View style={styles.duo}>
                  <UVCard
                    uv={data.current.uv}
                    textColor={textColor}
                    mutedColor={mutedColor}
                    cardBg={cellBg}
                    cardBorder={cellBorder}
                  />
                  <WindCompass
                    current={data.current}
                    textColor={textColor}
                    mutedColor={mutedColor}
                    cardBg={cellBg}
                    cardBorder={cellBorder}
                  />
                </View>

                {todayAstro && (
                  <SunArc
                    astro={todayAstro}
                    location={data.location}
                    textColor={textColor}
                    mutedColor={mutedColor}
                    cardBg={cellBg}
                    cardBorder={cellBorder}
                  />
                )}

                {data.current.air_quality && (
                  <AQICard
                    aq={data.current.air_quality}
                    textColor={textColor}
                    mutedColor={mutedColor}
                    cardBg={cellBg}
                    cardBorder={cellBorder}
                  />
                )}

                <MetaGrid
                  current={data.current}
                  textColor={textColor}
                  mutedColor={mutedColor}
                  tileBg={cellBg}
                  tileBorder={cellBorder}
                />

                <DailyList
                  days={data.forecast.forecastday}
                  textColor={textColor}
                  mutedColor={mutedColor}
                  rowBg={cellBg}
                  rowBorder={cellBorder}
                />
              </>
            )}
          </ScrollView>
        </SafeAreaView>
      </ConditionBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: {
    padding: Spacing.xl,
    gap: Spacing.lg,
    paddingBottom: Spacing.xxxl * 2,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  pillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  duo: { flexDirection: 'row', gap: Spacing.sm },
  btn: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.md,
    alignSelf: 'flex-start',
  },
});
