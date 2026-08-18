import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';

import { FontAssets } from '@/constants/theme';
import { PetStoreProvider } from '@/context/pet-store-context';
import { SessionProvider, useSession } from '@/context/session-context';
import { ThemeOverrideProvider } from '@/context/theme-override-context';
import { useColorScheme } from '@/hooks/use-color-scheme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts(FontAssets);

  return (
    <ThemeOverrideProvider>
      <SessionProvider>
        <PetStoreProvider>
          <SplashScreenController fontsLoaded={fontsLoaded} />
          <RootNavigator />
        </PetStoreProvider>
      </SessionProvider>
    </ThemeOverrideProvider>
  );
}

function SplashScreenController({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { isLoading } = useSession();
  if (fontsLoaded && !isLoading) {
    SplashScreen.hideAsync();
  }
  return null;
}

function RootNavigator() {
  const { user } = useSession();
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={!!user}>
          <Stack.Screen name="(app)" />
        </Stack.Protected>

        <Stack.Protected guard={!user}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
    </ThemeProvider>
  );
}
