import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useTheme } from '@/hooks/use-theme';
import { SITTERS } from '@/mocks/providers';

export default function HireSitterScreen() {
  const theme = useTheme();
  const { bookSitter } = usePetStore();

  return (
    <ModalScaffold title="Hire a sitter" backIcon="chevron-back" onBack={() => router.back()}>
      {SITTERS.map((s) => (
        <View key={s.id} style={[styles.row, { backgroundColor: theme.surface }]}>
          <View style={[styles.avatar, { backgroundColor: theme.neutral[200] }]}>
            <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
              {s.name.slice(0, 1)}
            </AppText>
          </View>
          <View style={styles.flex1}>
            <AppText variant="bodyStrong">{s.name}</AppText>
            <AppText variant="caption" color="textMuted">
              <Ionicons name="star" size={11} color={theme.accent} /> {s.rating} · ${s.rate}/visit
            </AppText>
          </View>
          <Button
            label="Book"
            onPress={() => {
              bookSitter(s);
              router.replace('/track-session');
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
