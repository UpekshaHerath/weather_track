import { useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import { useSettings } from '@/store/settings';

export function useColorScheme(): 'light' | 'dark' | null {
  const [hasHydrated, setHasHydrated] = useState(false);
  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const system = useRNColorScheme();
  const preference = useSettings((s) => s.themePreference);

  if (!hasHydrated) return 'light';
  if (preference === 'light') return 'light';
  if (preference === 'dark') return 'dark';
  return system ?? null;
}
