import { useColorScheme as useSystemColorScheme } from 'react-native';

import { useSettings } from '@/store/settings';

export function useColorScheme(): 'light' | 'dark' | null {
  const system = useSystemColorScheme();
  const preference = useSettings((s) => s.themePreference);
  if (preference === 'light') return 'light';
  if (preference === 'dark') return 'dark';
  return system ?? null;
}
