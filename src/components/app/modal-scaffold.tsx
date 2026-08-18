import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ModalHeader } from '@/components/app/modal-header';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function ModalScaffold({
  title,
  onBack,
  backIcon,
  children,
}: {
  title: string;
  onBack?: () => void;
  backIcon?: 'close' | 'chevron-back';
  children: React.ReactNode;
}) {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: theme.background }]} edges={['top', 'bottom']}>
      <View style={styles.centerWrap}>
        <View style={styles.inner}>
          <ModalHeader title={title} onBack={onBack} backIcon={backIcon} />
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            {children}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centerWrap: { flex: 1, alignItems: 'center' },
  inner: { flex: 1, width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing[4] + 2 },
  scrollContent: { paddingBottom: Spacing[8] },
});
