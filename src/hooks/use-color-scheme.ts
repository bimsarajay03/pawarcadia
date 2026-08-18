import { useThemeOverride } from '@/context/theme-override-context';

export function useColorScheme() {
  return useThemeOverride().scheme;
}
