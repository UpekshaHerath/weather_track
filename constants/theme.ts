import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0B1220',
    textMuted: '#5B6478',
    background: '#F4F6FB',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    border: 'rgba(11, 18, 32, 0.08)',
    tint: '#2563EB',
    accent: '#F59E0B',
    danger: '#DC2626',
    success: '#16A34A',
    icon: '#5B6478',
    tabIconDefault: '#5B6478',
    tabIconSelected: '#2563EB',
    glass: 'rgba(255, 255, 255, 0.55)',
    overlay: 'rgba(11, 18, 32, 0.04)',
  },
  dark: {
    text: '#F5F7FB',
    textMuted: '#9AA3B2',
    background: '#0B1220',
    surface: '#121A2C',
    surfaceElevated: '#1A2236',
    border: 'rgba(255, 255, 255, 0.08)',
    tint: '#7CA9FF',
    accent: '#FBBF24',
    danger: '#F87171',
    success: '#4ADE80',
    icon: '#9AA3B2',
    tabIconDefault: '#6B7488',
    tabIconSelected: '#7CA9FF',
    glass: 'rgba(255, 255, 255, 0.06)',
    overlay: 'rgba(0, 0, 0, 0.25)',
  },
} as const;

export const Spacing = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const Radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const Typography = {
  display: { fontSize: 88, fontWeight: '200' as const, letterSpacing: -2 },
  h1: { fontSize: 32, fontWeight: '700' as const, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '600' as const },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodyStrong: { fontSize: 15, fontWeight: '600' as const, lineHeight: 22 },
  caption: { fontSize: 12, fontWeight: '500' as const, letterSpacing: 0.4 },
  mono: { fontSize: 14, fontWeight: '500' as const },
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
