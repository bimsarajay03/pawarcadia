import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import { WALKERS } from '@/mocks/providers';

export default function HireWalkerScreen() {
  const theme = useTheme();
  const { bookWalker } = usePetStore();

  return (
    <ModalScaffold title="Hire a walker" backIcon="chevron-back" onBack={() => router.back()}>
      {WALKERS.map((w) => (
        <View key={w.id} style={[styles.row, { backgroundColor: theme.surface }]}>
          <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
            <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
              {w.name.slice(0, 1)}
            </AppText>
          </View>
          <View style={styles.flex1}>
            <AppText variant="bodyStrong">{w.name}</AppText>
            <AppText variant="caption" color="textMuted">
              <Ionicons name="star" size={11} color={theme.accent} /> {w.rating} · {w.distance} · ${w.rate}/hr
            </AppText>
          </View>
          <Button
            label="Book"
            onPress={() => {
              bookWalker(w);
              router.replace('/track-walker');
            }}
          />
        </View>
      ))}
    </ModalScaffold>
  );
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    padding: Spacing[3] + 2,
    borderRadius: Radius.md,
    marginBottom: Spacing[3],
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
