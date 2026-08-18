import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppHeader } from '@/components/app/app-header';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import { MaxContentWidth, Radius, Spacing } from '@/constants/theme';
import { usePetStore } from '@/context/pet-store-context';
import { useSession } from '@/context/session-context';
import { useThemeOverride } from '@/context/theme-override-context';
import { useTheme } from '@/hooks/use-theme';
import { EXTENSIONS } from '@/mocks/extensions';

export default function ProfileScreen() {
  const theme = useTheme();
  const { user, logOut } = useSession();
  const { pets, activePetId, selectPet } = usePetStore();
  const { scheme, toggleDarkMode } = useThemeOverride();

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: theme.background }]} edges={['top']}>
      <View style={styles.centerWrap}>
        <View style={styles.inner}>
          <AppHeader title="Profile" />
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
            <View style={styles.identity}>
              <View style={[styles.avatar, { backgroundColor: theme.accentScale[200] }]}>
                <AppText variant="h3" style={{ color: theme.accentScale[800] }}>
                  {(user?.name ?? '?').slice(0, 1)}
                </AppText>
              </View>
              <View>
                <AppText variant="cardTitle">{user?.name}</AppText>
                <AppText variant="bodySmall" color="textMuted">
                  {user?.email}
                </AppText>
              </View>
            </View>

            <SectionLabel>My pets</SectionLabel>
            <View style={styles.section}>
              {pets.map((pet) => (
                <Pressable
                  key={pet.id}
                  onPress={() => selectPet(pet.id)}
                  style={[styles.row, { borderBottomColor: theme.divider }]}>
                  <View style={[styles.petAvatar, { backgroundColor: pet.avatarBg }]}>
                    <AppText variant="bodyStrong" style={{ color: theme.neutral[900] }}>
                      {pet.initials}
                    </AppText>
                  </View>
                  <View style={styles.flex1}>
                    <AppText variant="bodyStrong">{pet.name}</AppText>
                    <AppText variant="caption" color="textMuted">
                      {pet.breed}
                    </AppText>
                  </View>
                  {pet.id === activePetId ? <Tag label="Active" variant="accent" /> : null}
                </Pressable>
              ))}
              <Pressable
                onPress={() => router.push('/add-pet')}
                style={[styles.row, { borderBottomColor: theme.divider }]}>
                <View style={[styles.petAvatar, styles.addAvatar, { borderColor: theme.divider }]}>
                  <Ionicons name="add" size={18} color={theme.text} />
                </View>
                <AppText variant="bodyStrong">Add a pet</AppText>
              </Pressable>
            </View>

            <Button
              label="Care instructions"
              variant="secondary"
              fullWidth
              onPress={() => router.push('/care-instructions')}
              style={styles.careButton}
            />

            <View style={[styles.divider, { backgroundColor: theme.divider }]} />

            <SectionLabel>Extensions &amp; what&apos;s next</SectionLabel>
            <View style={styles.section}>
              {EXTENSIONS.map((ext) => (
                <Pressable
                  key={ext.id}
                  onPress={() => router.push(`/extension/${ext.id}`)}
                  style={[styles.row, { borderBottomColor: theme.divider }]}>
                  <Ionicons
                    name={ext.icon}
                    size={18}
                    color={ext.tagVariant === 'pink' ? theme.pinkScale[700] : theme.accentScale[700]}
                  />
                  <AppText variant="bodyStrong" style={styles.flex1}>
                    {ext.title}
                  </AppText>
                  <Tag label="Soon" variant={ext.tagVariant} />
                </Pressable>
              ))}
            </View>

            <SectionLabel>Settings</SectionLabel>
            <View style={[styles.settingRow, { borderBottomColor: theme.divider }]}>
              <AppText variant="bodyStrong" style={styles.flex1}>
                Dark mode
              </AppText>
              <Switch value={scheme === 'dark'} onValueChange={toggleDarkMode} />
            </View>

            <Button
              label="Sign out"
              variant="secondary"
              fullWidth
              onPress={logOut}
              style={styles.signOutButton}
            />
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <AppText variant="sectionLabel" style={styles.sectionLabel}>
      {children}
    </AppText>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  flex1: { flex: 1 },
  centerWrap: { flex: 1, alignItems: 'center' },
  inner: { flex: 1, width: '100%', maxWidth: MaxContentWidth, paddingHorizontal: Spacing[4] + 2 },
  scrollContent: { paddingBottom: 130 },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    marginBottom: Spacing[6],
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionLabel: { marginBottom: Spacing[2] + 2 },
  section: { marginBottom: Spacing[4] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing[3],
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  petAvatar: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addAvatar: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  careButton: { marginBottom: Spacing[4] },
  divider: {
    height: 2,
    borderRadius: 2,
    marginBottom: Spacing[4],
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    marginBottom: Spacing[6],
  },
  signOutButton: { marginBottom: Spacing[6] },
});
