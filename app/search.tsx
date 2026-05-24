import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useCitySearch } from '@/hooks/use-city-search';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { haptics } from '@/lib/haptics';
import { useSavedLocations } from '@/store/saved-locations';

export default function SearchScreen() {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const [q, setQ] = useState('');
  const { data, isFetching, error } = useCitySearch(q);
  const add = useSavedLocations((s) => s.add);
  const cities = useSavedLocations((s) => s.cities);
  const existingIds = useMemo(() => new Set(cities.map((c) => c.id)), [cities]);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]}>
      <View style={styles.header}>
        <ThemedText style={Typography.h2}>Add a city</ThemedText>
        <Pressable onPress={() => router.back()} hitSlop={12}>
          <ThemedText style={[Typography.bodyStrong, { color: palette.tint }]}>Done</ThemedText>
        </Pressable>
      </View>

      <View
        style={[
          styles.inputWrap,
          { backgroundColor: palette.surface, borderColor: palette.border },
        ]}>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search city, ZIP, or coordinates"
          placeholderTextColor={palette.textMuted}
          autoFocus
          autoCorrect={false}
          autoCapitalize="words"
          returnKeyType="search"
          style={[styles.input, { color: palette.text }]}
        />
        {isFetching && <ActivityIndicator color={palette.tint} />}
      </View>

      {error ? (
        <ThemedText style={[Typography.body, { color: palette.danger, marginTop: Spacing.md }]}>
          {(error as Error).message}
        </ThemedText>
      ) : null}

      <FlatList
        data={data ?? []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingVertical: Spacing.sm, gap: Spacing.xs }}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => {
          const already = existingIds.has(item.id);
          return (
            <Pressable
              disabled={already}
              onPress={() => {
                haptics.success();
                add({
                  id: item.id,
                  name: item.name,
                  region: item.region,
                  country: item.country,
                  lat: item.lat,
                  lon: item.lon,
                });
                router.back();
              }}
              style={({ pressed }) => [
                styles.row,
                {
                  backgroundColor: palette.surface,
                  borderColor: palette.border,
                  opacity: already ? 0.5 : pressed ? 0.7 : 1,
                },
              ]}>
              <View style={{ flex: 1 }}>
                <ThemedText style={Typography.bodyStrong}>{item.name}</ThemedText>
                <ThemedText style={[Typography.caption, { color: palette.textMuted }]}>
                  {item.region ? `${item.region}, ` : ''}
                  {item.country}
                </ThemedText>
              </View>
              <ThemedText
                style={[
                  Typography.bodyStrong,
                  { color: already ? palette.textMuted : palette.tint },
                ]}>
                {already ? 'Added' : 'Add'}
              </ThemedText>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          q.trim().length < 2 ? (
            <ThemedText
              style={[
                Typography.body,
                { color: palette.textMuted, padding: Spacing.lg, textAlign: 'center' },
              ]}>
              Type at least 2 characters to search.
            </ThemedText>
          ) : !isFetching ? (
            <ThemedText
              style={[
                Typography.body,
                { color: palette.textMuted, padding: Spacing.lg, textAlign: 'center' },
              ]}>
              No matches.
            </ThemedText>
          ) : null
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, padding: Spacing.xl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderRadius: Radii.lg,
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
    gap: Spacing.sm,
  },
});
