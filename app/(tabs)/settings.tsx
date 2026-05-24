import Constants from 'expo-constants';
import { Linking, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Segmented } from '@/components/ui/segmented';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { haptics } from '@/lib/haptics';
import { isExpoGo } from '@/lib/runtime';
import { ensurePermission } from '@/services/notifications/manager';
import { useNotificationsSettings } from '@/store/notifications';
import { useSettings } from '@/store/settings';

export default function SettingsScreen() {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];

  const {
    tempUnit,
    speedUnit,
    precipUnit,
    pressureUnit,
    themePreference,
    setTempUnit,
    setSpeedUnit,
    setPrecipUnit,
    setPressureUnit,
    setThemePreference,
  } = useSettings();

  const notif = useNotificationsSettings();

  const guard = async (next: boolean, onAllowed: (v: boolean) => void) => {
    if (!next) {
      onAllowed(false);
      return;
    }
    const ok = await ensurePermission();
    if (!ok) {
      haptics.warning();
      return;
    }
    haptics.success();
    onAllowed(true);
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: palette.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ThemedText style={Typography.h1}>Settings</ThemedText>

        <Section title="UNITS" mutedColor={palette.textMuted}>
          <Field label="Temperature" mutedColor={palette.textMuted}>
            <Segmented
              value={tempUnit}
              onChange={setTempUnit}
              options={[
                { value: 'C', label: '°C' },
                { value: 'F', label: '°F' },
              ]}
            />
          </Field>
          <Field label="Wind speed" mutedColor={palette.textMuted}>
            <Segmented
              value={speedUnit}
              onChange={setSpeedUnit}
              options={[
                { value: 'kmh', label: 'km/h' },
                { value: 'mph', label: 'mph' },
                { value: 'ms', label: 'm/s' },
              ]}
            />
          </Field>
          <Field label="Precipitation" mutedColor={palette.textMuted}>
            <Segmented
              value={precipUnit}
              onChange={setPrecipUnit}
              options={[
                { value: 'mm', label: 'mm' },
                { value: 'in', label: 'in' },
              ]}
            />
          </Field>
          <Field label="Pressure" mutedColor={palette.textMuted}>
            <Segmented
              value={pressureUnit}
              onChange={setPressureUnit}
              options={[
                { value: 'hPa', label: 'hPa' },
                { value: 'inHg', label: 'inHg' },
              ]}
            />
          </Field>
        </Section>

        <Section title="APPEARANCE" mutedColor={palette.textMuted}>
          <Field label="Theme" mutedColor={palette.textMuted}>
            <Segmented
              value={themePreference}
              onChange={setThemePreference}
              options={[
                { value: 'system', label: 'System' },
                { value: 'light', label: 'Light' },
                { value: 'dark', label: 'Dark' },
              ]}
            />
          </Field>
        </Section>

        <Section title="NOTIFICATIONS" mutedColor={palette.textMuted}>
          {isExpoGo && (
            <View
              style={[
                styles.notice,
                { backgroundColor: palette.surface, borderColor: palette.border },
              ]}>
              <ThemedText style={[Typography.bodyStrong, { color: palette.accent }]}>
                Expo Go limitation
              </ThemedText>
              <ThemedText style={[Typography.body, { color: palette.textMuted, marginTop: 4 }]}>
                Notifications require a development build. Toggles below are inert in Expo Go.
                Build a dev client with{' '}
                <ThemedText style={[Typography.mono, { color: palette.text }]}>
                  eas build -p android --profile development
                </ThemedText>{' '}
                or run{' '}
                <ThemedText style={[Typography.mono, { color: palette.text }]}>
                  npx expo run:android
                </ThemedText>
                .
              </ThemedText>
            </View>
          )}
          <ToggleRow
            label="Morning summary"
            value={notif.dailySummary}
            onChange={(v) => guard(v, notif.setDailySummary)}
            palette={palette}
          />
          {notif.dailySummary && (
            <Field label="Time" mutedColor={palette.textMuted}>
              <Segmented
                value={String(notif.dailyHour)}
                onChange={(v) => notif.setDailyHour(parseInt(v, 10))}
                options={[
                  { value: '6', label: '6 AM' },
                  { value: '7', label: '7 AM' },
                  { value: '8', label: '8 AM' },
                  { value: '9', label: '9 AM' },
                ]}
              />
            </Field>
          )}
          <ToggleRow
            label="Rain in next 2 hours"
            value={notif.rainSoon}
            onChange={(v) => guard(v, notif.setRainSoon)}
            palette={palette}
          />
          <ToggleRow
            label="Severe weather alerts"
            value={notif.severeAlerts}
            onChange={(v) => guard(v, notif.setSevereAlerts)}
            palette={palette}
          />
          <ThemedText style={[Typography.caption, { color: palette.textMuted }]}>
            Notifications use local scheduling. Summary refreshes when you open the app.
          </ThemedText>
        </Section>

        <Section title="ABOUT" mutedColor={palette.textMuted}>
          <View
            style={[
              styles.aboutCard,
              { backgroundColor: palette.surface, borderColor: palette.border },
            ]}>
            <Row label="Version" value={Constants.expoConfig?.version ?? '1.0.0'} palette={palette} />
            <Row
              label="Data"
              value="WeatherAPI.com"
              palette={palette}
              onPress={() => Linking.openURL('https://www.weatherapi.com/')}
            />
          </View>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({
  title,
  mutedColor,
  children,
}: {
  title: string;
  mutedColor: string;
  children: React.ReactNode;
}) {
  return (
    <View style={{ gap: Spacing.sm, marginTop: Spacing.lg }}>
      <ThemedText style={[Typography.caption, { color: mutedColor }]}>{title}</ThemedText>
      <View style={{ gap: Spacing.md }}>{children}</View>
    </View>
  );
}

function Field({
  label,
  mutedColor,
  children,
}: {
  label: string;
  mutedColor: string;
  children: React.ReactNode;
}) {
  return (
    <View style={{ gap: 6 }}>
      <ThemedText style={[Typography.body, { color: mutedColor }]}>{label}</ThemedText>
      {children}
    </View>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
  palette,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  palette: (typeof Colors)['light'] | (typeof Colors)['dark'];
}) {
  return (
    <View
      style={[
        styles.toggleRow,
        { backgroundColor: palette.surface, borderColor: palette.border },
      ]}>
      <ThemedText style={[Typography.bodyStrong, { flex: 1 }]}>{label}</ThemedText>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: palette.tint, false: palette.border }}
      />
    </View>
  );
}

function Row({
  label,
  value,
  palette,
  onPress,
}: {
  label: string;
  value: string;
  palette: (typeof Colors)['light'] | (typeof Colors)['dark'];
  onPress?: () => void;
}) {
  return (
    <View style={styles.aboutRow}>
      <ThemedText style={[Typography.body, { color: palette.textMuted }]}>{label}</ThemedText>
      <ThemedText
        onPress={onPress}
        style={[Typography.bodyStrong, { color: onPress ? palette.tint : palette.text }]}>
        {value}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: Spacing.xl, paddingBottom: Spacing.xxxl },
  aboutCard: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
  notice: {
    padding: Spacing.md,
    borderRadius: Radii.lg,
    borderWidth: 1,
  },
});
