import { router } from 'expo-router';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCurrentPosition } from '@/hooks/use-current-position';
import { haptics } from '@/lib/haptics';
import { useSavedLocations } from '@/store/saved-locations';

export default function LocationsScreen() {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const cities = useSavedLocations((s) => s.cities);
  const remove = useSavedLocations((s) => s.remove);
  const { status, position } = useCurrentPosition(false);

  const confirmRemove = (id: number, name: string) => {
    haptics.warning();
    Alert.alert('Remove location', `Remove ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          haptics.medium();
          remove(id);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]} edges={['top']}>
      <View style={styles.header}>
        <ThemedText style={Typography.h1}>Locations</ThemedText>
        <Pressable
          onPress={() => {
            haptics.light();
            router.push('/search');
          }}
          style={({ pressed }) => [
            styles.addBtn,
            { backgroundColor: palette.tint, opacity: pressed ? 0.85 : 1 },
          ]}>
          <ThemedText style={[Typography.bodyStrong, { color: '#fff' }]}>+ Add</ThemedText>
        </Pressable>
      </View>

      <View style={{ paddingHorizontal: Spacing.xl, gap: Spacing.sm }}>
        {status === 'granted' && position && (
          <View
            style={[
              styles.row,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}>
            <View style={{ flex: 1 }}>
              <ThemedText style={Typography.bodyStrong}>
                {position.label ?? 'Current location'}
              </ThemedText>
              <ThemedText style={[Typography.caption, { color: palette.textMuted }]}>
                Auto-detected via GPS
              </ThemedText>
            </View>
            <View style={[styles.tag, { backgroundColor: palette.overlay }]}>
              <ThemedText style={[Typography.caption, { color: palette.textMuted }]}>
                MY LOCATION
              </ThemedText>
            </View>
          </View>
        )}

        {cities.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}>
            <ThemedText style={Typography.h3}>No saved cities yet</ThemedText>
            <ThemedText style={[Typography.body, { color: palette.textMuted, marginTop: 6 }]}>
              Tap + Add to search and pin a city. Pinned cities show up as swipeable pages on the
              Today tab.
            </ThemedText>
          </View>
        ) : (
          cities.map((c) => (
            <Pressable
              key={c.id}
              onLongPress={() => confirmRemove(c.id, c.name)}
              style={({ pressed }) => [
                styles.row,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}>
              <View style={{ flex: 1 }}>
                <ThemedText style={Typography.bodyStrong}>{c.name}</ThemedText>
                <ThemedText style={[Typography.caption, { color: palette.textMuted }]}>
                  {c.region ? `${c.region}, ` : ''}
                  {c.country}
                </ThemedText>
              </View>
              <Pressable
                onPress={() => confirmRemove(c.id, c.name)}
                hitSlop={12}
                style={styles.removeBtn}>
                <ThemedText style={[Typography.bodyStrong, { color: palette.danger }]}>
                  Remove
                </ThemedText>
              </Pressable>
            </Pressable>
          ))
        )}

        {cities.length > 0 && (
          <ThemedText
            style={[
              Typography.caption,
              { color: palette.textMuted, marginTop: Spacing.sm, textAlign: 'center' },
            ]}>
            Long-press a row to remove
          </ThemedText>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  addBtn: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Radii.pill,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radii.pill,
  },
  removeBtn: { padding: Spacing.xs },
  emptyCard: {
    padding: Spacing.lg,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
});
