import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ConditionBackground } from '@/components/weather/condition-background';
import { Radii, Spacing, Typography } from '@/constants/theme';
import { useCurrentPosition } from '@/hooks/use-current-position';
import { haptics } from '@/lib/haptics';
import { ensurePermission } from '@/services/notifications/manager';
import { useNotificationsSettings } from '@/store/notifications';
import { useOnboarding } from '@/store/onboarding';

type Slide = {
  key: string;
  title: string;
  body: string;
  cta: string;
  action: 'next' | 'location' | 'notifications' | 'done';
};

const SLIDES: Slide[] = [
  {
    key: 'welcome',
    title: 'Weather Track',
    body: 'Clean, fast forecasts with hourly detail, air quality, sun cycle, and severe alerts — all in one place.',
    cta: 'Continue',
    action: 'next',
  },
  {
    key: 'location',
    title: 'Local weather instantly',
    body: 'Allow location access to see the forecast where you are. You can also add cities manually any time.',
    cta: 'Allow location',
    action: 'location',
  },
  {
    key: 'notifications',
    title: 'Stay ahead of the weather',
    body: 'Optional morning summary and rain-soon alerts. You can change these later in Settings.',
    cta: 'Enable notifications',
    action: 'notifications',
  },
  {
    key: 'done',
    title: 'You’re all set',
    body: 'Swipe between locations on the Today tab. Pull down to refresh.',
    cta: 'Get started',
    action: 'done',
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);

  const { request } = useCurrentPosition(false);
  const setNotifDaily = useNotificationsSettings((s) => s.setDailySummary);
  const setNotifSevere = useNotificationsSettings((s) => s.setSevereAlerts);
  const setCompleted = useOnboarding((s) => s.setCompleted);

  const goNext = () => {
    const next = Math.min(index + 1, SLIDES.length - 1);
    listRef.current?.scrollToIndex({ index: next, animated: true });
    setIndex(next);
    haptics.selection();
  };

  const handleCta = async (slide: Slide) => {
    if (slide.action === 'next') return goNext();
    if (slide.action === 'location') {
      await request();
      return goNext();
    }
    if (slide.action === 'notifications') {
      const ok = await ensurePermission();
      if (ok) {
        setNotifDaily(true);
        setNotifSevere(true);
        haptics.success();
      }
      return goNext();
    }
    if (slide.action === 'done') {
      haptics.success();
      setCompleted(true);
      router.replace('/(tabs)');
    }
  };

  const onMomentumEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    if (idx !== index) setIndex(idx);
  };

  return (
    <ConditionBackground bucket="clearNight" scheme="dark">
      <SafeAreaView style={styles.root}>
        <View style={styles.skipRow}>
          <Pressable
            hitSlop={12}
            onPress={() => {
              setCompleted(true);
              router.replace('/(tabs)');
            }}>
            <ThemedText style={[Typography.bodyStrong, { color: 'rgba(245,247,251,0.85)' }]}>
              Skip
            </ThemedText>
          </Pressable>
        </View>

        <FlatList
          ref={listRef}
          data={SLIDES}
          keyExtractor={(s) => s.key}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumEnd}
          getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
          renderItem={({ item }) => (
            <View style={[styles.slide, { width }]}>
              <ThemedText style={[Typography.h1, { color: '#F5F7FB', textAlign: 'center' }]}>
                {item.title}
              </ThemedText>
              <ThemedText
                style={[
                  Typography.body,
                  { color: 'rgba(245,247,251,0.75)', textAlign: 'center' },
                ]}>
                {item.body}
              </ThemedText>
            </View>
          )}
        />

        <View style={styles.bottom}>
          <View style={styles.dots}>
            {SLIDES.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: '#F5F7FB',
                    opacity: i === index ? 1 : 0.35,
                    width: i === index ? 22 : 6,
                  },
                ]}
              />
            ))}
          </View>
          <Pressable
            onPress={() => handleCta(SLIDES[index])}
            style={({ pressed }) => [
              styles.cta,
              { backgroundColor: '#F5F7FB', opacity: pressed ? 0.85 : 1 },
            ]}>
            <ThemedText style={[Typography.bodyStrong, { color: '#0B1220' }]}>
              {SLIDES[index].cta}
            </ThemedText>
          </Pressable>
        </View>
      </SafeAreaView>
    </ConditionBackground>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  skipRow: {
    alignItems: 'flex-end',
    padding: Spacing.xl,
  },
  slide: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    justifyContent: 'center',
    gap: Spacing.md,
  },
  bottom: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  cta: {
    paddingVertical: Spacing.md,
    borderRadius: Radii.pill,
    alignItems: 'center',
  },
});
