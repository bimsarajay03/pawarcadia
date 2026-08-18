import { Stack } from 'expo-router';

export default function AppLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />

      <Stack.Screen name="add-pet" options={{ presentation: 'modal' }} />
      <Stack.Screen name="pet-wiki" options={{ presentation: 'modal' }} />
      <Stack.Screen name="care-instructions" options={{ presentation: 'modal' }} />
      <Stack.Screen name="extension/[id]" options={{ presentation: 'modal' }} />
      <Stack.Screen name="services" options={{ presentation: 'modal' }} />
      <Stack.Screen name="hire-walker" options={{ presentation: 'modal' }} />
      <Stack.Screen name="hire-sitter" options={{ presentation: 'modal' }} />
      <Stack.Screen name="track-walker" options={{ presentation: 'modal' }} />
      <Stack.Screen name="track-session" options={{ presentation: 'modal' }} />
      <Stack.Screen name="book-appointment" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
