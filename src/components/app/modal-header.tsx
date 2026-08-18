import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function ModalHeader({
  title,
  onBack,
  backIcon = 'close',
}: {
  title: string;
  onBack?: () => void;
  backIcon?: 'close' | 'chevron-back';
}) {
  const theme = useTheme();
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onBack ?? (() => router.back())}
        style={[styles.button, { backgroundColor: theme.surface }]}>
        <Ionicons name={backIcon} size={18} color={theme.text} />
      </Pressable>
      <AppText variant="h3" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      <View style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing[3] + 6,
    paddingBottom: Spacing[3],
    gap: Spacing[2],
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
});
