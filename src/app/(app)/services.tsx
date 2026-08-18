import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ModalScaffold } from '@/components/app/modal-scaffold';
import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const OPTIONS = [
  { title: 'Hire a dog walker', icon: 'paw-outline', href: '/hire-walker' },
  { title: 'Hire a pet sitter', icon: 'people-outline', href: '/hire-sitter' },
  { title: 'Book a vet visit', icon: 'medical-outline', href: '/book-appointment?kind=vet' },
  { title: 'Book grooming', icon: 'cut-outline', href: '/book-appointment?kind=grooming' },
] as const;

export default function ServicesScreen() {
  const theme = useTheme();

  return (
    <ModalScaffold title="Services">
      {OPTIONS.map((opt) => (
        <Pressable
          key={opt.title}
          onPress={() => router.push(opt.href)}
          style={[styles.row, { backgroundColor: theme.surface, borderColor: theme.divider }]}>
          <Ionicons name={opt.icon} size={20} color={theme.accentScale[700]} />
          <AppText variant="bodyStrong" style={styles.flex1}>
            {opt.title}
          </AppText>
          <Ionicons name="chevron-forward" size={16} color={theme.textFaint} />
        </Pressable>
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
    borderWidth: 1,
    marginBottom: Spacing[3],
  },
});
