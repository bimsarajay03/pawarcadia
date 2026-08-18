import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app/app-header';
import { PetSwitcher } from '@/components/app/pet-switcher';
import { MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function ScreenScaffold({
  title,
  showPetSwitcher,
  children,
}: {
  title: string;
  showPetSwitcher?: boolean;
  children: React.ReactNode;
}) {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.centerWrap}>
        <View style={styles.inner}>
          <AppHeader title={title} />
          {showPetSwitcher ? <PetSwitcher /> : null}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            {children}
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  centerWrap: {
    flex: 1,
    alignItems: 'center',
  },
  inner: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing[4] + 2,
  },
  scrollContent: {
    paddingBottom: 130,
  },
});
