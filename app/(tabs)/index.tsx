import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { GlassCard } from '@/components/weather/glass-card';
import { LocationView } from '@/components/weather/location-view';
import { PageDots } from '@/components/weather/page-dots';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCurrentPosition } from '@/hooks/use-current-position';
import { haptics } from '@/lib/haptics';
import { useActiveLocation } from '@/store/active-location';
import { useSavedLocations } from '@/store/saved-locations';
import type { WxQueryInput } from '@/services/api/types';

type Page =
  | { key: string; kind: 'gps'; label: string; query: WxQueryInput }
  | { key: string; kind: 'city'; label: string; query: WxQueryInput; cityId: number };

const AnimatedFlatList = Animated.FlatList<Page>;

export default function TodayScreen() {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const setActive = useActiveLocation((s) => s.setActive);
  const cities = useSavedLocations((s) => s.cities);
  const { status, position, request } = useCurrentPosition(true);

  const { width } = useWindowDimensions();
  const [pageIndex, setPageIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const pages: Page[] = useMemo(() => {
    const out: Page[] = [];
    if (position) {
      out.push({
        key: 'gps',
        kind: 'gps',
        label: position.label ? `${position.label} · My Location` : 'My Location',
        query: { lat: position.lat, lon: position.lon },
      });
    }
    for (const c of cities) {
      out.push({
        key: `city-${c.id}`,
        kind: 'city',
        label: c.name,
        query: { lat: c.lat, lon: c.lon },
        cityId: c.id,
      });
    }
    return out;
  }, [position, cities]);

  useEffect(() => {
    const safeIdx = Math.min(pageIndex, Math.max(pages.length - 1, 0));
    const page = pages[safeIdx];
    if (!page) return;
    if (page.kind === 'gps') {
      setActive({ kind: 'gps', lat: position!.lat, lon: position!.lon, label: position!.label });
    } else {
      const city = cities.find((c) => c.id === page.cityId);
      if (city) setActive({ kind: 'city', ...city });
    }
  }, [pageIndex, pages, position, cities, setActive]);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollX.value = e.contentOffset.x;
    },
  });

  const onMomentumEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const idx = Math.round(e.nativeEvent.contentOffset.x / width);
      if (idx !== pageIndex) {
        setPageIndex(idx);
        haptics.light();
      }
    },
    [width, pageIndex]
  );

  const renderItem = useCallback(
    ({ item }: { item: Page }) => (
      <LocationView query={item.query} width={width} headerLabel={item.label.toUpperCase()} />
    ),
    [width]
  );

  if (status === 'requesting' && pages.length === 0) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]} edges={['top']}>
        <View style={[styles.center, { padding: Spacing.xl }]}>
          <ActivityIndicator color={palette.tint} />
          <ThemedText style={[Typography.body, { marginTop: Spacing.sm }]}>
            Detecting your location…
          </ThemedText>
        </View>
      </SafeAreaView>
    );
  }

  if (pages.length === 0) {
    return (
      <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]} edges={['top']}>
        <View style={{ padding: Spacing.xl, gap: Spacing.md }}>
          <ThemedText style={Typography.h1}>Welcome</ThemedText>
          <GlassCard tone={scheme === 'dark' ? 'dark' : 'light'}>
            <ThemedText style={Typography.h3}>No location yet</ThemedText>
            <ThemedText style={[Typography.body, { color: palette.textMuted, marginTop: 6 }]}>
              {status === 'denied'
                ? 'Location access was denied. Add a city manually or grant permission.'
                : 'Enable location for instant local weather, or add cities from the Locations tab.'}
            </ThemedText>
            {status === 'denied' && (
              <Pressable
                onPress={() => {
                  haptics.light();
                  void request();
                }}
                style={[styles.btn, { backgroundColor: palette.tint }]}>
                <ThemedText style={[Typography.bodyStrong, { color: '#fff' }]}>
                  Allow location
                </ThemedText>
              </Pressable>
            )}
          </GlassCard>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      <AnimatedFlatList
        data={pages}
        keyExtractor={(p) => p.key}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        onMomentumScrollEnd={onMomentumEnd}
        getItemLayout={(_, idx) => ({ length: width, offset: width * idx, index: idx })}
      />
      <View style={styles.dotsWrap} pointerEvents="none">
        <PageDots count={pages.length} scrollX={scrollX} pageWidth={width} color="#FFFFFF" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  btn: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.md,
    alignSelf: 'flex-start',
  },
  dotsWrap: {
    position: 'absolute',
    bottom: Spacing.md,
    left: 0,
    right: 0,
  },
});
