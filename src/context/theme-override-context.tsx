import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react';
import { Platform, useColorScheme as useSystemColorScheme } from 'react-native';

type ThemeOverrideValue = {
  scheme: 'light' | 'dark';
  isManual: boolean;
  toggleDarkMode: () => void;
};

const ThemeOverrideContext = createContext<ThemeOverrideValue | null>(null);

export function useThemeOverride() {
  const value = useContext(ThemeOverrideContext);
  if (!value) throw new Error('useThemeOverride must be used within a ThemeOverrideProvider');
  return value;
}

// On web (static rendering) RN's useColorScheme can mismatch between the server render and
// client hydration, so it's ignored until after the first client effect runs.
function useHydrationSafeSystemScheme() {
  const [hasHydrated, setHasHydrated] = useState(Platform.OS !== 'web');
  useEffect(() => setHasHydrated(true), []);
  const systemScheme = useSystemColorScheme();
  return hasHydrated ? systemScheme : 'light';
}

export function ThemeOverrideProvider({ children }: PropsWithChildren) {
  const systemScheme = useHydrationSafeSystemScheme();
  const [manual, setManual] = useState<'light' | 'dark' | null>(null);

  const scheme = manual ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const value: ThemeOverrideValue = {
    scheme,
    isManual: manual !== null,
    toggleDarkMode: () => setManual(scheme === 'dark' ? 'light' : 'dark'),
  };

  return <ThemeOverrideContext.Provider value={value}>{children}</ThemeOverrideContext.Provider>;
}
